import { createHash, randomUUID } from "node:crypto";
import {
  constants as fsConstants,
  createReadStream,
  createWriteStream,
} from "node:fs";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import * as ort from "onnxruntime-node";

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMAGE_DIRECTORY = path.join(PROJECT_ROOT, "public", "imagenes", "perfumes");
const CATALOG_FILE = path.join(PROJECT_ROOT, "src", "data", "perfumes.ts");
const TEST_IMAGES = [
  "al_qiam_silver.webp",
  "qaed_al_fursan.webp",
  "brun_liquid.webp",
  "sauvage.webp",
  "eclaire_lataf.webp",
];
const MODEL_REVISION = "e48a20765fb421d19dcdb0bf3cc61e802ca5ec8f";
const MODEL_URL = `https://huggingface.co/PramaLLC/BEN2/resolve/${MODEL_REVISION}/BEN2_Base.onnx`;
const MODEL_SHA256 = "22cea62108ff53b7ccc20f7a008bf30494228d84b1687f29ecbe76936a998101";
const MODEL_SIZE_BYTES = 222_932_053;
const MODEL_LICENSE = "MIT";
const MODEL_NAME = "BEN2 Base";
const MODEL_INPUT_SIZE = 1024;
const MODEL_OUTPUT_NAME = "17728";
const OUTPUT_SIZE = 1000;
const OUTPUT_MARGIN = 0.1;
const PREVIEW_BACKGROUNDS = [
  { name: "blanco", color: "#ffffff" },
  { name: "negro", color: "#000000" },
  { name: "beige", color: "#d8c3a5" },
];

let sessionPromise;

function parseArguments(argv) {
  const options = { mode: null, output: null, replace: false, confirmed: false };

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === "--test" || argument === "--all") {
      if (options.mode) {
        throw new Error("Elige solo uno de --test o --all.");
      }
      options.mode = argument.slice(2);
    } else if (argument === "--output") {
      options.output = argv[index + 1];
      if (!options.output) {
        throw new Error("--output requiere una ruta.");
      }
      index += 1;
    } else if (argument === "--replace") {
      options.replace = true;
    } else if (argument === "--confirm-replace") {
      options.confirmed = true;
    } else if (argument === "--help") {
      options.mode = "help";
    } else {
      throw new Error(`Opción desconocida: ${argument}`);
    }
  }

  if (options.mode === "help") {
    return options;
  }
  if (!options.mode) {
    throw new Error("Indica --test o --all. No se modifican originales por defecto.");
  }
  if (options.replace && (options.mode !== "all" || !options.confirmed)) {
    throw new Error("--replace requiere --all y --confirm-replace.");
  }
  if (options.confirmed && !options.replace) {
    throw new Error("--confirm-replace solo se usa junto con --replace.");
  }

  return options;
}

function printHelp() {
  console.log(
    [
      "Uso:",
      "  npm run images:backgrounds -- --test [--output <ruta>]",
      "  npm run images:backgrounds -- --all [--output <ruta>]",
      "  npm run images:backgrounds -- --all --replace --confirm-replace",
      "",
      "--test procesa solo cinco imágenes seleccionadas y nunca reemplaza originales.",
      "--all prepara una copia de revisión de las imágenes del catálogo.",
      "--replace crea un respaldo verificado y reemplaza solo tras completar todo sin errores.",
    ].join("\n"),
  );
}

function isImageFile(name) {
  return /\.(?:webp|png|jpe?g)$/i.test(name);
}

async function getCatalog() {
  const source = await fs.readFile(CATALOG_FILE, "utf8");
  const references = [...source.matchAll(/\bimage\s*:\s*["']([^"']+)["']/g)].map(
    (match) => match[1],
  );
  const referencedNames = new Set();
  const invalidReferences = [];

  for (const reference of references) {
    if (!reference.startsWith("/imagenes/perfumes/")) {
      invalidReferences.push(reference);
      continue;
    }
    referencedNames.add(path.posix.basename(reference));
  }

  const directoryEntries = await fs.readdir(IMAGE_DIRECTORY);
  const fileNames = new Set(directoryEntries.filter(isImageFile));
  const missing = [...referencedNames].filter((name) => !fileNames.has(name));
  const unreferenced = [...fileNames].filter((name) => !referencedNames.has(name));

  return {
    productCount: references.length,
    referencedNames: [...referencedNames].sort(),
    presentNames: [...referencedNames].filter((name) => fileNames.has(name)).sort(),
    missing: missing.sort(),
    unreferenced: unreferenced.sort(),
    invalidReferences,
    hasLegacyEclaireReference: source.includes("eclaire.webp"),
  };
}

async function inspectImage(filePath) {
  const metadata = await sharp(filePath).metadata();
  const stats = metadata.hasAlpha ? await sharp(filePath).stats() : null;
  const alphaChannel = stats?.channels.at(-1);
  const hasTransparency = Boolean(alphaChannel && alphaChannel.min < 255);

  return {
    width: metadata.width,
    height: metadata.height,
    format: metadata.format,
    hasAlphaChannel: Boolean(metadata.hasAlpha),
    hasTransparency,
  };
}

function getModelPath() {
  const cacheRoot = process.env.LOCALAPPDATA || os.homedir();
  return path.join(
    cacheRoot,
    "NoirParfums",
    "models",
    `ben2-${MODEL_REVISION}`,
    "BEN2_Base.onnx",
  );
}

async function ensureModelFile() {
  const modelPath = getModelPath();
  await fs.mkdir(path.dirname(modelPath), { recursive: true });

  let existingStats;
  try {
    existingStats = await fs.stat(modelPath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
  if (existingStats) {
    if (
      existingStats.size === MODEL_SIZE_BYTES &&
      (await hashFile(modelPath)) === MODEL_SHA256
    ) {
      return modelPath;
    }
    await fs.rm(modelPath, { force: true });
  }

  console.log("Descargando BEN2 Base MIT (223 MB) para inferencia local...");
  const response = await fetch(MODEL_URL);
  if (!response.ok) {
    throw new Error(`Descarga del modelo fallida: HTTP ${response.status}`);
  }

  const temporaryPath = `${modelPath}.${randomUUID()}.tmp`;
  try {
    if (!response.body) {
      throw new Error("La descarga del modelo no devolvió contenido.");
    }
    await pipeline(
      Readable.fromWeb(response.body),
      createWriteStream(temporaryPath, { flags: "wx" }),
    );
    const downloadedStats = await fs.stat(temporaryPath);
    if (downloadedStats.size !== MODEL_SIZE_BYTES) {
      throw new Error(`Tamaño de pesos inesperado: ${downloadedStats.size} bytes.`);
    }
    if ((await hashFile(temporaryPath)) !== MODEL_SHA256) {
      throw new Error("El SHA-256 de los pesos BEN2 no coincide.");
    }
    await fs.rename(temporaryPath, modelPath);
  } finally {
    await fs.rm(temporaryPath, { force: true });
  }

  return modelPath;
}

async function getSession() {
  if (!sessionPromise) {
    sessionPromise = (async () => {
      const modelPath = await ensureModelFile();
      const session = await ort.InferenceSession.create(modelPath, {
        executionProviders: ["cpu"],
        graphOptimizationLevel: "all",
        intraOpNumThreads: 4,
        interOpNumThreads: 1,
      });
      if (!session.inputNames[0] || !session.outputNames.includes(MODEL_OUTPUT_NAME)) {
        await session.release();
        throw new Error("El ONNX de BEN2 tiene entradas o salidas inesperadas.");
      }
      return session;
    })().catch((error) => {
      sessionPromise = undefined;
      throw error;
    });
  }
  return sessionPromise;
}

async function decodeRgb(filePath) {
  const decoded = await sharp(filePath)
    .rotate()
    .toColourspace("srgb")
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  if (decoded.info.channels !== 3) {
    throw new Error(`${path.basename(filePath)} no se pudo decodificar como RGB.`);
  }
  return decoded;
}

async function inferAlpha(rgb, width, height) {
  const scale = Math.min(MODEL_INPUT_SIZE / width, MODEL_INPUT_SIZE / height);
  const resizedWidth = Math.max(1, Math.round(width * scale));
  const resizedHeight = Math.max(1, Math.round(height * scale));
  const resized = await sharp(rgb, { raw: { width, height, channels: 3 } })
    .resize(resizedWidth, resizedHeight, { fit: "fill", kernel: "lanczos3" })
    .raw()
    .toBuffer();
  const planeSize = MODEL_INPUT_SIZE * MODEL_INPUT_SIZE;
  const modelPixels = Buffer.alloc(3 * planeSize, 127);
  const offsetX = Math.floor((MODEL_INPUT_SIZE - resizedWidth) / 2);
  const offsetY = Math.floor((MODEL_INPUT_SIZE - resizedHeight) / 2);

  for (let y = 0; y < resizedHeight; y += 1) {
    const sourceStart = y * resizedWidth * 3;
    const targetStart = ((y + offsetY) * MODEL_INPUT_SIZE + offsetX) * 3;
    modelPixels.set(
      resized.subarray(sourceStart, sourceStart + resizedWidth * 3),
      targetStart,
    );
  }

  const inputData = new Float32Array(3 * planeSize);
  for (let pixel = 0; pixel < planeSize; pixel += 1) {
    for (let channel = 0; channel < 3; channel += 1) {
      inputData[channel * planeSize + pixel] =
        modelPixels[pixel * 3 + channel] / 255;
    }
  }

  const session = await getSession();
  const input = new ort.Tensor("float32", inputData, [
    1,
    3,
    MODEL_INPUT_SIZE,
    MODEL_INPUT_SIZE,
  ]);
  const outputs = await session.run(
    { [session.inputNames[0]]: input },
    [MODEL_OUTPUT_NAME],
  );
  const output = outputs[MODEL_OUTPUT_NAME];
  if (
    !output ||
    (output.type !== "float32" && output.type !== "float16") ||
    output.dims.at(-1) !== MODEL_INPUT_SIZE ||
    output.dims.at(-2) !== MODEL_INPUT_SIZE ||
    !ArrayBuffer.isView(output.data) ||
    output.data.length !== planeSize
  ) {
    throw new Error("BEN2 devolvió una máscara incompatible.");
  }

  let minimum = Infinity;
  let maximum = -Infinity;
  for (const value of output.data) {
    minimum = Math.min(minimum, value);
    maximum = Math.max(maximum, value);
  }
  if (!Number.isFinite(minimum) || !Number.isFinite(maximum) || maximum <= minimum) {
    throw new Error("BEN2 devolvió una máscara vacía.");
  }

  const normalized = Buffer.alloc(planeSize);
  const range = maximum - minimum;
  for (let index = 0; index < planeSize; index += 1) {
    normalized[index] = Math.round(((output.data[index] - minimum) / range) * 255);
  }

  const mask = await sharp(normalized, {
    raw: { width: MODEL_INPUT_SIZE, height: MODEL_INPUT_SIZE, channels: 1 },
  })
    .extract({
      left: offsetX,
      top: offsetY,
      width: resizedWidth,
      height: resizedHeight,
    })
    .resize(width, height, { fit: "fill", kernel: "lanczos3" })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (mask.info.channels !== 1) {
    throw new Error("BEN2 generó una máscara con canales inesperados.");
  }
  return mask.data;
}

function findForegroundBounds(alpha, width, height) {
  const rows = new Uint32Array(height);
  const columns = new Uint32Array(width);
  let maximumRowCount = 0;
  let maximumColumnCount = 0;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (alpha[y * width + x] >= 16) {
        rows[y] += 1;
        columns[x] += 1;
        maximumRowCount = Math.max(maximumRowCount, rows[y]);
        maximumColumnCount = Math.max(maximumColumnCount, columns[x]);
      }
    }
  }

  const rowThreshold =
    maximumRowCount > 4 ? Math.max(2, Math.floor(maximumRowCount * 0.001)) : 1;
  const columnThreshold =
    maximumColumnCount > 4 ? Math.max(2, Math.floor(maximumColumnCount * 0.001)) : 1;
  let top = rows.findIndex((count) => count >= rowThreshold);
  let bottom = height - 1;
  while (bottom > top && rows[bottom] < rowThreshold) {
    bottom -= 1;
  }
  let left = columns.findIndex((count) => count >= columnThreshold);
  let right = width - 1;
  while (right > left && columns[right] < columnThreshold) {
    right -= 1;
  }

  if (top < 0 || left < 0 || right <= left || bottom <= top) {
    throw new Error("No se detectó un producto visible en la máscara.");
  }

  return {
    left: Math.max(0, left - 2),
    top: Math.max(0, top - 2),
    width: Math.min(width - 1, right + 2) - Math.max(0, left - 2) + 1,
    height: Math.min(height - 1, bottom + 2) - Math.max(0, top - 2) + 1,
  };
}

async function createTransparentWebp(filePath) {
  const decoded = await decodeRgb(filePath);
  const { width, height } = decoded.info;
  const alpha = await inferAlpha(decoded.data, width, height);
  const bounds = findForegroundBounds(alpha, width, height);
  const usableSize = OUTPUT_SIZE * (1 - OUTPUT_MARGIN * 2);
  const scale = Math.min(usableSize / bounds.width, usableSize / bounds.height);
  const outputWidth = Math.max(1, Math.round(bounds.width * scale));
  const outputHeight = Math.max(1, Math.round(bounds.height * scale));
  const left = Math.round((OUTPUT_SIZE - outputWidth) / 2);
  const top = Math.round((OUTPUT_SIZE - outputHeight) / 2);
  const croppedRgb = await sharp(decoded.data, {
    raw: { width, height, channels: 3 },
  })
    .extract(bounds)
    .resize(outputWidth, outputHeight, { fit: "fill", kernel: "lanczos3" })
    .toColourspace("srgb")
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const croppedAlpha = await sharp(alpha, {
    raw: { width, height, channels: 1 },
  })
    .extract(bounds)
    .resize(outputWidth, outputHeight, { fit: "fill", kernel: "lanczos3" })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (croppedRgb.info.channels !== 3 || croppedAlpha.info.channels !== 1) {
    throw new Error("Sharp devolvió canales inesperados al redimensionar la máscara.");
  }
  const rgba = Buffer.alloc(outputWidth * outputHeight * 4);

  for (let pixel = 0; pixel < outputWidth * outputHeight; pixel += 1) {
    const sourceOffset = pixel * 3;
    const outputOffset = pixel * 4;
    rgba[outputOffset] = croppedRgb.data[sourceOffset];
    rgba[outputOffset + 1] = croppedRgb.data[sourceOffset + 1];
    rgba[outputOffset + 2] = croppedRgb.data[sourceOffset + 2];
    rgba[outputOffset + 3] = croppedAlpha.data[pixel];
  }

  const layer = await sharp(rgba, {
    raw: { width: outputWidth, height: outputHeight, channels: 4 },
  })
    .png()
    .toBuffer();
  const result = await sharp({
    create: {
      width: OUTPUT_SIZE,
      height: OUTPUT_SIZE,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: layer, left, top }])
    .webp({ quality: 95, alphaQuality: 100 })
    .toBuffer();
  const resultMetadata = await sharp(result).metadata();
  const resultStats = await sharp(result).stats();
  const resultAlpha = resultStats.channels.at(-1);

  if (
    resultMetadata.width !== OUTPUT_SIZE ||
    resultMetadata.height !== OUTPUT_SIZE ||
    !resultMetadata.hasAlpha ||
    !resultAlpha ||
    resultAlpha.max < 128 ||
    resultAlpha.min === 255
  ) {
    throw new Error("El WebP resultante no cumple resolución o transparencia.");
  }

  return result;
}

async function hashFile(filePath) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(filePath)) {
    hash.update(chunk);
  }
  return hash.digest("hex");
}

async function createBackup() {
  const backupRoot = path.resolve(PROJECT_ROOT, "..", "backup-perfumes-originales");
  await fs.mkdir(backupRoot, { recursive: true });
  const backupDirectory = path.join(
    backupRoot,
    `snapshot-${new Date().toISOString().replaceAll(/[:.]/g, "-")}-${randomUUID().slice(0, 8)}`,
  );
  await fs.mkdir(backupDirectory, { recursive: false });
  const names = (await fs.readdir(IMAGE_DIRECTORY)).filter(isImageFile).sort();
  const records = [];

  for (const name of names) {
    const sourcePath = path.join(IMAGE_DIRECTORY, name);
    const destinationPath = path.join(backupDirectory, name);
    await fs.copyFile(sourcePath, destinationPath, fsConstants.COPYFILE_EXCL);
    const sourceHash = await hashFile(sourcePath);
    const backupHash = await hashFile(destinationPath);
    if (sourceHash !== backupHash) {
      throw new Error(`La verificación del respaldo falló: ${name}`);
    }
    records.push({ name, sha256: sourceHash });
  }

  const manifest = {
    createdAt: new Date().toISOString(),
    source: IMAGE_DIRECTORY,
    snapshot: backupDirectory,
    count: records.length,
    files: records,
  };
  await fs.writeFile(
    path.join(backupDirectory, "manifest.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
    { flag: "wx" },
  );
  console.log(`Respaldo verificado: ${backupDirectory} (${records.length} imágenes)`);
  return backupDirectory;
}

async function makePreviewPanel(filePath, fileName, background, outputPath) {
  const image = await sharp(filePath)
    .rotate()
    .resize(360, 360, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  const label = Buffer.from(
    `<svg width="400" height="42" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="${background.color}"/><text x="12" y="28" font-family="Arial,sans-serif" font-size="16" fill="${background.name === "negro" ? "#ffffff" : "#222222"}">${fileName} — ${background.name}</text></svg>`,
  );
  await sharp({
    create: {
      width: 400,
      height: 430,
      channels: 3,
      background: background.color,
    },
  })
    .composite([
      { input: label, left: 0, top: 0 },
      { input: image, left: 20, top: 55 },
    ])
    .png()
    .toFile(outputPath);
}

async function createComparisonSheet(files, directory, sheetName) {
  const cellWidth = 400;
  const cellHeight = 430;
  const sheetPath = path.join(directory, `${sheetName}.png`);
  const panels = [];

  for (let row = 0; row < files.length; row += 1) {
    for (let column = 0; column < PREVIEW_BACKGROUNDS.length; column += 1) {
      const item = files[row];
      const panelPath = path.join(
        directory,
        `.${sheetName}-${row}-${column}.png`,
      );
      await makePreviewPanel(
        item.path,
        item.name,
        PREVIEW_BACKGROUNDS[column],
        panelPath,
      );
      panels.push({
        input: panelPath,
        left: column * cellWidth,
        top: row * cellHeight,
      });
    }
  }

  await sharp({
    create: {
      width: cellWidth * PREVIEW_BACKGROUNDS.length,
      height: cellHeight * files.length,
      channels: 3,
      background: "#ffffff",
    },
  })
    .composite(panels)
    .png()
    .toFile(sheetPath);

  for (const panel of panels) {
    await fs.rm(panel.input, { force: true });
  }
  return sheetPath;
}

async function createOutputDirectory(requestedPath, mode) {
  const outputPath = path.resolve(
    requestedPath ||
      path.join(
        os.tmpdir(),
        `noir-perfumes-${mode}-${new Date().toISOString().replaceAll(/[:.]/g, "-")}-${randomUUID().slice(0, 6)}`,
      ),
  );
  const relativeToImages = path.relative(IMAGE_DIRECTORY, outputPath);
  if (
    relativeToImages === "" ||
    (!relativeToImages.startsWith("..") && !path.isAbsolute(relativeToImages))
  ) {
    throw new Error("La carpeta de resultados no puede estar dentro de public/imagenes/perfumes.");
  }
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.mkdir(outputPath, { recursive: false });
  return outputPath;
}

async function main() {
  const options = parseArguments(process.argv.slice(2));
  if (options.mode === "help") {
    printHelp();
    return;
  }

  const catalog = await getCatalog();
  console.log(
    `Catálogo: ${catalog.productCount} productos; ${catalog.presentNames.length} imágenes referenciadas presentes; ${catalog.missing.length} faltantes.`,
  );
  if (catalog.invalidReferences.length > 0) {
    throw new Error(`Rutas de imagen inesperadas: ${catalog.invalidReferences.join(", ")}`);
  }
  if (catalog.hasLegacyEclaireReference) {
    throw new Error("Se encontró una referencia antigua a eclaire.webp.");
  }
  if (options.replace && catalog.missing.length > 0) {
    throw new Error(
      `No se reemplazarán imágenes mientras falten referencias del catálogo: ${catalog.missing.join(", ")}`,
    );
  }

  const selectedNames =
    options.mode === "test" ? TEST_IMAGES : catalog.presentNames;
  for (const name of TEST_IMAGES) {
    if (!catalog.presentNames.includes(name)) {
      throw new Error(`Falta la imagen de prueba requerida: ${name}`);
    }
  }

  const outputDirectory = await createOutputDirectory(options.output, options.mode);
  let backupDirectory = null;
  if (options.replace) {
    backupDirectory = await createBackup();
  }

  const results = [];
  for (const name of selectedNames) {
    const sourcePath = path.join(IMAGE_DIRECTORY, name);
    const outputPath = path.join(outputDirectory, name);
    try {
      const inspection = await inspectImage(sourcePath);
      if (inspection.hasTransparency) {
        if (!options.replace) {
          await fs.copyFile(sourcePath, outputPath, fsConstants.COPYFILE_EXCL);
        }
        results.push({
          name,
          status: "already-transparent",
          ...inspection,
        });
        console.log(`Ya transparente; sin reprocesar: ${name}`);
      } else {
        const output = await createTransparentWebp(sourcePath);
        await fs.writeFile(outputPath, output, { flag: "wx" });
        const outputInspection = await inspectImage(outputPath);
        results.push({
          name,
          status: "processed",
          needsManualReview: true,
          ...inspection,
          output: {
            width: outputInspection.width,
            height: outputInspection.height,
            format: outputInspection.format,
            hasTransparency: outputInspection.hasTransparency,
          },
        });
        console.log(`Procesada para revisión: ${name}`);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      results.push({ name, status: "error", error: message });
      console.error(`ERROR ${name}: ${message}`);
    }
  }

  const testFiles = options.mode === "test" ? TEST_IMAGES : selectedNames;
  let beforeSheet = null;
  let afterSheet = null;
  if (options.mode === "test") {
    const beforeFiles = testFiles.map((name) => ({
      name,
      path: path.join(IMAGE_DIRECTORY, name),
    }));
    const afterFiles = testFiles
      .filter((name) => results.some((result) => result.name === name && result.status !== "error"))
      .map((name) => ({ name, path: path.join(outputDirectory, name) }));
    beforeSheet = await createComparisonSheet(beforeFiles, outputDirectory, "comparacion-antes");
    afterSheet = await createComparisonSheet(afterFiles, outputDirectory, "comparacion-despues");
  }

  let replacements = 0;
  if (options.replace) {
    const failed = results.some((result) => result.status === "error");
    if (failed) {
      console.error("Hay errores; no se reemplazó ninguna imagen original.");
    } else {
      for (const result of results) {
        if (result.status !== "processed") {
          continue;
        }
        const destination = path.join(IMAGE_DIRECTORY, result.name);
        const temporary = `${destination}.${randomUUID()}.tmp`;
        await fs.copyFile(
          path.join(outputDirectory, result.name),
          temporary,
          fsConstants.COPYFILE_EXCL,
        );
        await fs.rename(temporary, destination);
        replacements += 1;
      }
    }
  }

  const report = {
    createdAt: new Date().toISOString(),
    mode: options.mode,
    outputDirectory,
    model: {
      name: MODEL_NAME,
      repository: "https://huggingface.co/PramaLLC/BEN2",
      revision: MODEL_REVISION,
      license: MODEL_LICENSE,
      weightsSha256: MODEL_SHA256,
      localInference: true,
      weightsDownloadedFrom: "Hugging Face only; no photos are uploaded",
    },
    catalog: {
      products: catalog.productCount,
      filesPresent: catalog.presentNames.length,
      missing: catalog.missing,
      unreferenced: catalog.unreferenced,
      legacyEclaireReference: catalog.hasLegacyEclaireReference,
    },
    backupDirectory,
    summary: {
      selected: selectedNames.length,
      alreadyTransparent: results.filter((result) => result.status === "already-transparent").length,
      processed: results.filter((result) => result.status === "processed").length,
      needsManualReview: results.filter((result) => result.needsManualReview).length,
      errors: results.filter((result) => result.status === "error").length,
      replaced: replacements,
    },
    images: results,
    comparisons: { before: beforeSheet, after: afterSheet },
  };
  const reportPath = path.join(outputDirectory, "report.json");
  await fs.writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, { flag: "wx" });
  console.log(`Informe: ${reportPath}`);
  if (beforeSheet && afterSheet) {
    console.log(`Comparación antes: ${beforeSheet}`);
    console.log(`Comparación después: ${afterSheet}`);
  }
  if (backupDirectory) {
    console.log(`Respaldo previo al reemplazo: ${backupDirectory}`);
  }
  if (sessionPromise) {
    const session = await sessionPromise.catch(() => null);
    await session?.release();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});

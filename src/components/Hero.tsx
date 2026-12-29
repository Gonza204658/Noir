
import Image from "next/image";
import { PHEROMONES_PRICE } from "@/data/business";

export default function Hero() {
  return (
    <section className="noir-hero">

      <div className="noir-hero-inner">

        {/* CONTENIDO */}
        <div className="noir-hero-content">

          <span className="noir-hero-eyebrow">
            EL ARTE DE LA ESENCIA
          </span>

          <h1>
            Tu esencia
            <br />
            deja <em>huella.</em>
          </h1>

          <p className="noir-hero-description">
            Descubre fragancias que expresan tu
            personalidad y hacen inolvidable cada momento.
          </p>

          <a
            href="#catalogo"
            className="noir-hero-button"
          >
            Explorar fragancias

            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M4 12h16m-6-6 6 6-6 6" />
            </svg>
          </a>

          <ul className="noir-hero-benefits" aria-label="Beneficios">
            <li className="noir-hero-benefit">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M9 3h6M10 3v4l-4 4v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9l-4-4V3" />
                <path d="M7 14h10" />
              </svg>
              <span>Fragancias preparadas</span>
            </li>

            <li className="noir-hero-benefit">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
              </svg>
              <span>Alta calidad</span>
            </li>

            <li className="noir-hero-benefit">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
                <path d="M12 4v3m-1.5 1.5h3" />
              </svg>
              <span>
                Opción con feromonas (+ $
                {PHEROMONES_PRICE.toLocaleString("es-CO")})
              </span>
            </li>
          </ul>

        </div>

        {/* IMAGEN PRINCIPAL */}
        <div className="noir-hero-visual">
          <Image
            src="/imagenes/hero/preparacion_perfume.png"
            alt="Colección de fragancias NOIR PARFUMS"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 700px) 92vw, (max-width: 1440px) 50vw, 713px"
            className="noir-hero-image"
          />
        </div>

      </div>
    </section>
  );
}

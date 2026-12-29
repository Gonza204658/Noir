
"use client";

import { useEffect, useRef } from "react";
import { perfumes } from "@/data/perfumes";

function normalizeBrandName(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export default function Brands() {
  const brandsByKey = new Map<string, string>();

  perfumes.forEach((perfume) => {
    if (!perfume.available) return;

    const normalizedName = normalizeBrandName(perfume.brand);
    const key = normalizedName.toLocaleLowerCase("es");

    if (!brandsByKey.has(key)) {
      brandsByKey.set(key, normalizedName.toLocaleUpperCase("es"));
    }
  });

  const brands = Array.from(brandsByKey.values());
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    const track = trackRef.current;
    const firstList = firstListRef.current;

    if (!marquee || !track || !firstList) return;

    let sequenceWidth = firstList.offsetWidth;
    let position = 0;
    let dragging = false;
    let reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let lastPointerX = 0;
    let previousTime = performance.now();
    let animationFrame = 0;

    const normalizePosition = () => {
      if (sequenceWidth <= 0) return;

      while (position <= -sequenceWidth) {
        position += sequenceWidth;
      }
      while (position > 0) {
        position -= sequenceWidth;
      }
    };

    const render = () => {
      normalizePosition();
      track.style.transform = `translate3d(${position}px, 0, 0)`;
    };

    const animate = (time: number) => {
      const elapsed = Math.min((time - previousTime) / 1000, 0.1);
      previousTime = time;

      if (!reducedMotion && sequenceWidth > 0) {
        position -= sequenceWidth / 120 * elapsed;
      }

      render();
      animationFrame = window.requestAnimationFrame(animate);
    };

    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = firstList.offsetWidth;
      if (nextWidth <= 0 || nextWidth === sequenceWidth) return;

      if (sequenceWidth > 0) {
        position = position / sequenceWidth * nextWidth;
      }
      sequenceWidth = nextWidth;
      render();
    });

    resizeObserver.observe(firstList);

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      dragging = true;
      lastPointerX = event.clientX;
      marquee.setPointerCapture(event.pointerId);
      marquee.classList.add("is-dragging");
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!dragging) return;

      position += event.clientX - lastPointerX;
      lastPointerX = event.clientX;
      render();

      if (event.pointerType === "mouse") {
        event.preventDefault();
      }
    };

    const finishPointerInteraction = (event: PointerEvent) => {
      if (!dragging) return;

      dragging = false;
      if (marquee.hasPointerCapture(event.pointerId)) {
        marquee.releasePointerCapture(event.pointerId);
      }
      marquee.classList.remove("is-dragging");
    };

    marquee.addEventListener("pointerdown", handlePointerDown);
    marquee.addEventListener("pointermove", handlePointerMove);
    marquee.addEventListener("pointerup", finishPointerInteraction);
    marquee.addEventListener("pointercancel", finishPointerInteraction);

    render();
    previousTime = performance.now();
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      resizeObserver.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
      window.cancelAnimationFrame(animationFrame);
      marquee.removeEventListener("pointerdown", handlePointerDown);
      marquee.removeEventListener("pointermove", handlePointerMove);
      marquee.removeEventListener("pointerup", finishPointerInteraction);
      marquee.removeEventListener("pointercancel", finishPointerInteraction);
    };
  }, []);

  return (
    <section className="brands-section" id="marcas">
      <p>FRAGANCIAS DE GRANDES CASAS</p>

      <div
        ref={marqueeRef}
        className="brands-marquee"
        aria-label="Marcas disponibles"
      >
        <div ref={trackRef} className="brands-track">
          <div ref={firstListRef} className="brands-list">
            {brands.map((brand) => (
              <span key={brand}>{brand}</span>
            ))}
          </div>
          <div className="brands-list" aria-hidden="true">
            {brands.map((brand) => (
              <span key={`${brand}-copy`}>{brand}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

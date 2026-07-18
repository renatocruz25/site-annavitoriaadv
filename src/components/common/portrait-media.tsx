"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Retrato "vivo": toca o vídeo uma vez (sem loop) sobre a foto estática
 * (usada como poster/fallback enquanto o vídeo carrega ou caso ele falhe).
 * Toca quando entra na tela e para no último frame — nada de loop, que
 * era a causa do "piscar" no ponto de reinício.
 */
export function PortraitMedia({
  image,
  video,
  alt,
  className,
  sizes,
}: {
  image: string;
  video?: string;
  alt: string;
  className?: string;
  sizes: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    function tryPlay() {
      el?.play().catch(() => {
        // autoplay pode ser recusado momentaneamente (ex: aba em segundo
        // plano) — sem problema, o observer tenta de novo ao reaparecer.
      });
    }

    // Se o vídeo for interrompido no meio (não por ter terminado
    // naturalmente) enquanto está visível, retoma.
    function handleUnexpectedPause() {
      if (el && !el.ended) tryPlay();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          el?.pause();
        }
      },
      { threshold: 0.05 }
    );

    el.addEventListener("pause", handleUnexpectedPause);
    observer.observe(el);

    return () => {
      el.removeEventListener("pause", handleUnexpectedPause);
      observer.disconnect();
    };
  }, []);

  if (!video) {
    return (
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={video}
      poster={image}
      autoPlay
      muted
      playsInline
      preload="auto"
      aria-label={alt}
      className={cn("absolute inset-0 h-full w-full object-cover", className)}
    />
  );
}

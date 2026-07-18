"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

// Margem de segurança antes do fim real do clipe. Fazer o loop "chegar
// perto" do fim e voltar manualmente evita o flash/pisca que o atributo
// nativo `loop` causa em vários navegadores (o decoder reinicia do zero
// ao atingir o estado "ended" e mostra um frame preto/poster por um
// instante).
const LOOP_SAFETY_SECONDS = 0.15;

/**
 * Retrato "vivo": toca o vídeo em loop mudo sobre a foto estática (usada
 * como poster/fallback enquanto o vídeo carrega ou caso ele falhe).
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
  const shouldPlayRef = useRef(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    function tryPlay() {
      el?.play().catch(() => {
        // autoplay pode ser recusado momentaneamente (ex: aba em segundo
        // plano) — sem problema, o observer/gesto seguinte tenta de novo.
      });
    }

    function handleTimeUpdate() {
      if (!el || !el.duration) return;
      if (el.currentTime >= el.duration - LOOP_SAFETY_SECONDS) {
        el.currentTime = 0;
        tryPlay();
      }
    }

    // O navegador pode pausar o vídeo sozinho fora da viewport (economia
    // de recursos). Sem controle explícito, ele nem sempre retoma de
    // forma confiável ao voltar a aparecer, o que parece "pausar do
    // nada". O IntersectionObserver abaixo assume esse controle.
    function handleUnexpectedPause() {
      if (shouldPlayRef.current) tryPlay();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        shouldPlayRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          el?.pause();
        }
      },
      { threshold: 0.05 }
    );

    el.addEventListener("timeupdate", handleTimeUpdate);
    el.addEventListener("pause", handleUnexpectedPause);
    observer.observe(el);

    return () => {
      el.removeEventListener("timeupdate", handleTimeUpdate);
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

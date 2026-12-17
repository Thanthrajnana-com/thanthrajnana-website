"use client";

import { useSyncExternalStore } from "react";
import Reveal from "@/src/components/home/Reveal";

// Liquid blob that frames a photo: a knob on the left and a notch on the upper right.
const blob =
  "M150 42 C182 42 212 50 221 64 C227 74 223 84 219 92 C216 99 219 103 228 106 C244 112 256 132 255 152 " +
  "C254 176 238 195 214 208 C192 219 170 222 148 222 C118 222 88 214 74 202 C62 192 62 178 70 166 " +
  "C76 157 84 150 83 143 C82 136 70 138 61 134 C51 129 46 118 50 108 C54 97 66 92 78 91 " +
  "C88 90 90 80 96 68 C106 50 124 42 150 42 Z";

/**
 * The same blob pushed around by a smooth wave. Every anchor and control point moves with the field, so the
 * outline stays smooth and keeps the same commands, which is what lets the browser blend between shapes.
 */
function warp(path: string, phase: number, amount = 4) {
  return path.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, xs: string, ys: string) => {
    const x = Number(xs);
    const y = Number(ys);
    const dx = amount * Math.sin(y * 0.05 + phase);
    const dy = amount * Math.cos(x * 0.05 + phase * 1.4);
    return `${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`;
  });
}

const morph = [blob, warp(blob, 2.1), warp(blob, 4.2), blob].join(";");

/** The photo is drawn a little larger than asked, so it still fills the shape while the shape moves. */
const BLEED = 1.1;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const prefersReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;

type BlobImageProps = {
  /** Unique on the page: it names this image's gradient and clip path. */
  id: string;
  src: string;
  alt: string;
  /** Where the photo sits behind the shape, in the drawing's own units. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** Which side of its row the picture sits on, on wide screens. */
  side?: "left" | "right";
  /** Set when the picture sits on a dark or coloured background, so the rim is drawn in white. */
  onDark?: boolean;
};

export default function BlobImage({ id, src, alt, x, y, width, height, side = "right", onDark = false }: BlobImageProps) {
  const rim = onDark ? "#ffffff" : `url(#${id}-blue)`;
  const still = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => false);

  // The shape slowly changes between a few outlines. The clip and the rim share one timeline so they stay together.
  const wobble = still ? null : (
    <animate
      attributeName="d"
      dur="14s"
      repeatCount="indefinite"
      calcMode="spline"
      keyTimes="0;0.33;0.66;1"
      keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
      values={morph}
    />
  );

  const drops = [
    { duration: "5s", delay: "0s", shape: <ellipse cx="62" cy="70" rx="10" ry="12" transform="rotate(35 62 70)" /> },
    { duration: "6.5s", delay: "-2s", orange: true, shape: <circle cx="84" cy="45" r="7" /> },
    { duration: "5.5s", delay: "-3.5s", orange: true, shape: <ellipse cx="240" cy="80" rx="7" ry="9" transform="rotate(40 240 80)" /> },
  ];

  return (
    <figure className={`mx-auto w-full max-w-[26rem] ${side === "left" ? "lg:order-first lg:ml-0" : "lg:mr-0"}`}>
      <Reveal from="zoom">
        <svg viewBox="38 30 224 200" role="img" aria-label={alt} className="h-auto w-full">
          <defs>
            <linearGradient id={`${id}-blue`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#05aefc" />
              <stop offset="1" stopColor="#1259ca" />
            </linearGradient>
            <linearGradient id={`${id}-orange`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffa24d" />
              <stop offset="1" stopColor="#fe7405" />
            </linearGradient>
            <clipPath id={`${id}-clip`}>
              <path d={blob}>{wobble}</path>
            </clipPath>
          </defs>
          <image
            href={src}
            x={x - (width * (BLEED - 1)) / 2}
            y={y - (height * (BLEED - 1)) / 2}
            width={width * BLEED}
            height={height * BLEED}
            clipPath={`url(#${id}-clip)`}
          />
          <path d={blob} fill="none" stroke={rim} strokeWidth="6">{wobble}</path>
          <g fill={rim}>
            {drops.map(({ duration, delay, orange, shape }, i) => (
              <g key={i} className="blob-drop" fill={orange ? `url(#${id}-orange)` : undefined} style={{ animationDuration: duration, animationDelay: delay }}>
                {shape}
              </g>
            ))}
          </g>
        </svg>
      </Reveal>
    </figure>
  );
}

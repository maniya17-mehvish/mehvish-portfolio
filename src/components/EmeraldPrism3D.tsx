"use client";

import React, { useEffect, useRef } from "react";

interface EmeraldPrism3DProps {
  className?: string;
  size?: number;
}

type Vec3 = [number, number, number];

// Golden ratio icosahedron vertices for an architectural emerald crystal
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTS: Vec3[] = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
];

const VERTS: Vec3[] = RAW_VERTS.map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const FACES: [number, number, number][] = [
  [0, 11, 5],
  [0, 5, 1],
  [0, 1, 7],
  [0, 7, 10],
  [0, 10, 11],
  [1, 5, 9],
  [5, 11, 4],
  [11, 10, 2],
  [10, 7, 6],
  [7, 1, 8],
  [3, 9, 4],
  [3, 4, 2],
  [3, 2, 6],
  [3, 6, 8],
  [3, 8, 9],
  [4, 9, 5],
  [2, 4, 11],
  [6, 2, 10],
  [8, 6, 7],
  [9, 8, 1],
];

function rotateXYZ([x, y, z]: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate X
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;

  // Rotate Y
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;

  // Rotate Z
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;

  return [x3, y3, z2];
}

export function EmeraldPrism3D({
  className = "",
  size = 380,
}: EmeraldPrism3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let baseAngle = 0;

    const onMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.1;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 1.1;
    };

    const lightDir: Vec3 = [0.45, -0.65, 0.75];
    const lightLen = Math.hypot(...lightDir);
    const L: Vec3 = [
      lightDir[0] / lightLen,
      lightDir[1] / lightLen,
      lightDir[2] / lightLen,
    ];

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      if (!reduced) {
        baseAngle += 0.0055;
      }
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;

      const scrollOffset = window.scrollY * 0.0018;
      const rx = 0.35 + smoothMouseY + scrollOffset * 0.6;
      const ry = baseAngle + smoothMouseX + scrollOffset;
      const rz = baseAngle * 0.35;

      const isDark = document.documentElement.classList.contains("dark");
      const baseRgb = isDark ? "110, 231, 183" : "82, 183, 136";
      const highlightRgb = isDark ? "167, 243, 208" : "116, 198, 157";

      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.38;
      const fov = 3.4;

      // Transform outer crystal vertices
      const transformed = VERTS.map((v) => rotateXYZ(v, rx, ry, rz));
      const projected = transformed.map(([x, y, z]) => {
        const scale = fov / (fov - z * 0.85);
        return {
          px: cx + x * radius * scale,
          py: cy + y * radius * scale,
          z,
        };
      });

      // Transform inner counter-rotating core
      const innerTransformed = VERTS.map((v) =>
        rotateXYZ(v, -rx * 1.2, -ry * 1.4, -rz)
      );
      const innerProjected = innerTransformed.map(([x, y, z]) => {
        const scale = fov / (fov - z * 0.85);
        return {
          px: cx + x * (radius * 0.46) * scale,
          py: cy + y * (radius * 0.46) * scale,
          z,
        };
      });

      // Soft central ambient glow
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius * 1.25);
      grad.addColorStop(0, `rgba(${highlightRgb}, ${isDark ? 0.12 : 0.09})`);
      grad.addColorStop(1, `rgba(${baseRgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Draw inner core wireframe first
      ctx.strokeStyle = `rgba(${highlightRgb}, ${isDark ? 0.2 : 0.16})`;
      ctx.lineWidth = 0.75;
      for (const [a, b, c] of FACES) {
        const pa = innerProjected[a];
        const pb = innerProjected[b];
        const pc = innerProjected[c];
        ctx.beginPath();
        ctx.moveTo(pa.px, pa.py);
        ctx.lineTo(pb.px, pb.py);
        ctx.lineTo(pc.px, pc.py);
        ctx.closePath();
        ctx.stroke();
      }

      // Sort outer glass facets back-to-front (Painter's Algorithm)
      const sortedFaces = FACES.map(([a, b, c]) => {
        const va = transformed[a];
        const vb = transformed[b];
        const vc = transformed[c];
        const avgZ = (va[2] + vb[2] + vc[2]) / 3;

        // Compute face normal for 3D lighting
        const ux = vb[0] - va[0];
        const uy = vb[1] - va[1];
        const uz = vb[2] - va[2];
        const vx = vc[0] - va[0];
        const vy = vc[1] - va[1];
        const vz = vc[2] - va[2];
        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const dot = Math.max(
          0,
          (nx / nLen) * L[0] + (ny / nLen) * L[1] + (nz / nLen) * L[2]
        );

        return { a, b, c, avgZ, dot, front: nz > 0 };
      }).sort((f1, f2) => f1.avgZ - f2.avgZ);

      // Render shaded translucent glass facets
      for (const face of sortedFaces) {
        const pa = projected[face.a];
        const pb = projected[face.b];
        const pc = projected[face.c];

        ctx.beginPath();
        ctx.moveTo(pa.px, pa.py);
        ctx.lineTo(pb.px, pb.py);
        ctx.lineTo(pc.px, pc.py);
        ctx.closePath();

        const alphaBase = face.front
          ? isDark
            ? 0.035 + face.dot * 0.1
            : 0.025 + face.dot * 0.085
          : isDark
            ? 0.015
            : 0.01;

        ctx.fillStyle =
          face.dot > 0.65 && face.front
            ? `rgba(${highlightRgb}, ${alphaBase})`
            : `rgba(${baseRgb}, ${alphaBase})`;
        ctx.fill();

        ctx.strokeStyle = face.front
          ? `rgba(${highlightRgb}, ${isDark ? 0.3 : 0.22})`
          : `rgba(${baseRgb}, ${isDark ? 0.11 : 0.09})`;
        ctx.lineWidth = face.front ? 1 : 0.65;
        ctx.stroke();
      }

      // Draw crisp vertex nodes on front vertices
      for (const p of projected) {
        if (p.z > 0.15) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${highlightRgb}, ${isDark ? 0.48 : 0.38})`;
          ctx.fill();
        }
      }

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
    };
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

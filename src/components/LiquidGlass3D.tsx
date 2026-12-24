"use client";

import React, { useEffect, useRef } from "react";

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_dark;

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float map(vec3 p) {
  float t = u_time * 0.65;

  vec3 c1 = vec3(
    -0.35 + sin(t * 0.9) * 0.55,
    0.15 + cos(t * 0.75) * 0.38,
    sin(t * 0.6) * 0.35
  );
  vec3 c2 = vec3(
    0.45 + cos(t * 0.8) * 0.5,
    -0.2 + sin(t * 1.05) * 0.42,
    cos(t * 0.7) * 0.35
  );
  vec3 c3 = vec3(
    sin(t * 0.55 + 1.8) * 0.65,
    0.32 + sin(t * 0.95) * 0.3,
    -0.2 + sin(t * 0.8) * 0.3
  );

  // Cursor-controlled interactive liquid droplet
  vec3 cm = vec3(u_mouse.x * 1.65, u_mouse.y * 1.05, 0.25);

  float d = length(p - c1) - 0.52;
  d = smin(d, length(p - c2) - 0.46, 0.68);
  d = smin(d, length(p - c3) - 0.40, 0.68);
  d = smin(d, length(p - cm) - 0.36, 0.72);

  // Gentle organic surface undulation
  d += 0.018 * sin(p.x * 4.5 + t * 1.5) * cos(p.y * 4.5 - t * 1.2);
  return d;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.003, -0.003);
  return normalize(
    e.xyy * map(p + e.xyy) +
    e.yyx * map(p + e.yyx) +
    e.yxy * map(p + e.yxy) +
    e.xxx * map(p + e.xxx)
  );
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

  // Camera slightly shifted left-center so sculpture frames the Hero organically
  vec3 ro = vec3(0.18, 0.0, 3.35);
  vec3 rd = normalize(vec3(uv, -1.55));

  float t = 0.0;
  float hit = 0.0;
  for (int i = 0; i < 34; i++) {
    vec3 p = ro + rd * t;
    float d = map(p);
    if (d < 0.0025) {
      hit = 1.0;
      break;
    }
    if (t > 5.5) break;
    t += d * 0.9;
  }

  if (hit < 0.5) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec3 p = ro + rd * t;
  vec3 n = calcNormal(p);
  vec3 v = normalize(ro - p);

  vec3 l1 = normalize(vec3(0.65, 0.85, 0.9));
  vec3 l2 = normalize(vec3(-0.8, -0.5, 0.5));

  float diff1 = max(dot(n, l1), 0.0);
  float diff2 = max(dot(n, l2), 0.0);
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.8);

  vec3 h1 = normalize(l1 + v);
  float spec1 = pow(max(dot(n, h1), 0.0), 54.0);
  vec3 h2 = normalize(l2 + v);
  float spec2 = pow(max(dot(n, h2), 0.0), 28.0);

  // Fake studio environment reflection band
  vec3 refl = reflect(-v, n);
  float envBand = smoothstep(-0.2, 0.85, refl.y * 0.65 + refl.x * 0.35);

  vec3 col;
  float alpha;

  if (u_dark > 0.5) {
    // Dark Mode: Luminous Jade / Obsidian-Emerald Liquid Glass
    vec3 core = vec3(0.04, 0.24, 0.18);
    vec3 body = vec3(0.08, 0.58, 0.42);
    vec3 rim = vec3(0.45, 0.95, 0.74);

    col = mix(core, body, diff1 * 0.75 + envBand * 0.35);
    col += rim * fresnel * 0.85;
    col += vec3(0.25, 0.82, 0.60) * diff2 * 0.25;
    col += vec3(0.92, 1.0, 0.96) * spec1 * 0.85;
    col += rim * spec2 * 0.3;
    alpha = clamp(0.24 + fresnel * 0.44 + spec1 * 0.35, 0.0, 0.78);
  } else {
    // Light Mode: Frosted Pearl & Botanical Mint-Jade Glass
    vec3 core = vec3(0.76, 0.93, 0.85);
    vec3 body = vec3(0.32, 0.74, 0.55);
    vec3 rim = vec3(0.06, 0.52, 0.37);

    col = mix(core, body, fresnel * 0.6 + (1.0 - envBand) * 0.35);
    col = mix(col, vec3(0.92, 0.99, 0.95), diff1 * 0.45);
    col += rim * fresnel * 0.42;
    col += vec3(1.0) * spec1 * 0.95;
    col += vec3(0.65, 0.92, 0.78) * spec2 * 0.35;
    alpha = clamp(0.20 + fresnel * 0.38 + spec1 * 0.38, 0.0, 0.68);
  }

  // Premultiplied alpha output for silky blending over page background
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function LiquidGlass3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uDark = gl.getUniformLocation(prog, "u_dark");

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 1;
    let height = 1;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35) * 0.8;
      width = Math.max(1, Math.floor(parent.clientWidth * dpr));
      height = Math.max(1, Math.floor(parent.clientHeight * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      mouse.tx = Math.max(-1.2, Math.min(1.2, nx));
      mouse.ty = Math.max(-1.0, Math.min(1.0, ny));
    };

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = reduced ? 1.5 : (now - start) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.055;
      mouse.y += (mouse.ty - mouse.y) * 0.055;

      const isDark = document.documentElement.classList.contains("dark")
        ? 1
        : 0;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uDark, isDark);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    resize();
    rafId = requestAnimationFrame(render);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
    />
  );
}

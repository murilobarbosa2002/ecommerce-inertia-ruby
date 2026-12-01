import { type RefObject, useEffect } from "react";

import {
  createSceneProgram,
  type SceneProgram,
} from "@/lib/scene/webglProgram";

import fragmentSource from "./prism.frag.glsl?raw";
import vertexSource from "./prism.vert.glsl?raw";

const RESOLUTION_SCALE = 0.85;
const MAX_DPR = 1.5;
const POINTER_MEMORY_MS = 2500;
const STATIC_TIME = 20;
const TIME_OFFSET = 10;

export const SCENE_ACTIVE_ATTRIBUTE = "data-scene-webgl";

function readIntensity(dark: boolean): number {
  const value = Number.parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(
      "--scene-intensity",
    ),
  );

  return Number.isFinite(value) ? value : dark ? 0.5 : 0.62;
}

export default function usePrismScene(
  hostRef: RefObject<HTMLElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  motionDisabled: boolean,
): void {
  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    let scene: SceneProgram | null = null;
    let frame = 0;
    const startedAt = performance.now();
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let strength = 0;
    let lastMove = Number.NEGATIVE_INFINITY;

    const isDark = () => document.documentElement.classList.contains("dark");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const scale = dpr * RESOLUTION_SCALE;
      canvas.width = Math.max(2, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(2, Math.floor(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now: number) => {
      if (!scene) return;
      const dark = isDark();
      if (!motionDisabled) {
        pointerX += (targetX - pointerX) * 0.1;
        pointerY += (targetY - pointerY) * 0.1;
        const near = now - lastMove < POINTER_MEMORY_MS ? 1 : 0;
        strength += (near - strength) * 0.05;
      }
      const seconds = motionDisabled
        ? STATIC_TIME
        : (now - startedAt) / 1000 + TIME_OFFSET;

      gl.uniform2f(scene.uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(scene.uniforms.time, seconds);
      gl.uniform3f(scene.uniforms.pointer, pointerX, pointerY, strength);
      gl.uniform1f(scene.uniforms.dark, dark ? 1 : 0);
      gl.uniform1f(scene.uniforms.mix, readIntensity(dark));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      frame = 0;
      if (document.hidden) return;
      draw(now);
      if (!motionDisabled) frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const redrawNow = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      draw(performance.now());
      if (!motionDisabled) start();
    };

    const build = (): boolean => {
      scene = createSceneProgram(gl, vertexSource, fragmentSource);
      if (!scene) return false;
      resize();
      host.setAttribute(SCENE_ACTIVE_ATTRIBUTE, "");
      return true;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = (event.clientX - window.innerWidth / 2) / window.innerHeight;
      targetY = (window.innerHeight / 2 - event.clientY) / window.innerHeight;
      lastMove = performance.now();
    };

    const onResize = () => {
      if (!scene) return;
      resize();
      if (motionDisabled) redrawNow();
    };

    const onVisibility = () => {
      if (motionDisabled) {
        if (!document.hidden) redrawNow();
      } else {
        start();
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      frame = 0;
      scene = null;
      host.removeAttribute(SCENE_ACTIVE_ATTRIBUTE);
    };

    const onContextRestored = () => {
      if (!build()) return;
      redrawNow();
    };

    const themeObserver = new MutationObserver(() => {
      if (scene) redrawNow();
    });

    if (!build()) return;
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    redrawNow();

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (scene) gl.deleteProgram(scene.program);
      host.removeAttribute(SCENE_ACTIVE_ATTRIBUTE);
    };
  }, [hostRef, canvasRef, motionDisabled]);
}

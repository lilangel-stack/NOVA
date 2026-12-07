import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import HeadphonesSvg from './HeadphonesSvg.jsx';
import {
  createStudioEnvironment,
} from '../three/createNovaProModel.js';
import { createProductModel } from '../three/createEcosystemModels.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

const MODE_PRESETS = {
  hero: {
    cameraZ: 6.35,
    cameraY: 0.02,
    baseRotY: -0.44,
    baseRotX: 0.08,
    baseScale: 1.0,
    baseExplode: 0,
    rimBoost: false,
    svgFallbackView: 'front',
  },
  reveal: {
    cameraZ: 6.25,
    cameraY: 0.02,
    baseRotY: -0.52,
    baseRotX: 0.1,
    baseScale: 1.0,
    baseExplode: 0,
    rimBoost: false,
    svgFallbackView: 'front',
  },
  exploded: {
    cameraZ: 5.9,
    cameraY: 0.14,
    baseRotY: -0.38,
    baseRotX: 0.1,
    baseScale: 0.98,
    baseExplode: 1,
    rimBoost: false,
    svgFallbackView: 'exploded',
  },
  cta: {
    cameraZ: 6.25,
    cameraY: 0.02,
    baseRotY: -0.35,
    baseRotX: 0.06,
    baseScale: 1.0,
    baseExplode: 0,
    rimBoost: true,
    svgFallbackView: 'front',
  },
};

/**
 * Interactive / scroll-driven Three.js WebGL stage for NOVA PRO.
 * - Pauses rendering automatically when offscreen via IntersectionObserver.
 * - Renders a single static high-res frame when prefers-reduced-motion is enabled.
 * - Falls back seamlessly to <HeadphonesSvg /> if WebGL is unavailable.
 * - Disposes all GPU geometries, materials, textures, and context cleanly in Strict Mode.
 */
export default function Headphones3D({
  productId = 'nova-pro',
  mode = 'hero',
  finish = 'silver',
  motionStateRef = null,
  calloutRefs = null,
  className = '',
  ariaLabel = 'Modelo 3D interactivo de los audífonos NOVA PRO',
  interactive = true,
}) {
  const containerRef = useRef(null);
  const modelRef = useRef(null);
  const renderOnceRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const isReducedMotion = useReducedMotion();
  const preset = MODE_PRESETS[mode] || MODE_PRESETS.hero;

  // Update 3D metallic finish live without recreating the WebGL context
  useEffect(() => {
    if (!modelRef.current) return;
    modelRef.current.setFinish(finish);
    if (isReducedMotion) {
      renderOnceRef.current?.();
    }
  }, [finish, isReducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || webglFailed) return undefined;

    let renderer = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const isSmallViewport = window.innerWidth <= 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallViewport ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = preset.rimBoost ? 1.28 : 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = 'headphones-3d__canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');

    container.appendChild(renderer.domElement);

    // Scene & camera
    const scene = new THREE.Scene();
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    const cameraZ =
      productId === 'nova-buds'
        ? 4.6
        : productId === 'nova-sound' || productId === 'nova-dac'
          ? 5.0
          : preset.cameraZ;
    camera.position.set(0, preset.cameraY, cameraZ);
    camera.lookAt(0, 0, 0);
    renderer.setSize(width, height, false);

    // Procedural studio softbox IBL reflection map
    const envRT = createStudioEnvironment(renderer, preset.rimBoost);
    scene.environment = envRT.texture;

    // Studio key, cool silver rim, and subtle fill lights
    const keyLight = new THREE.DirectionalLight(0xffffff, preset.rimBoost ? 2.4 : 2.1);
    keyLight.position.set(4.5, 5.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd8e2f5, preset.rimBoost ? 3.2 : 2.0);
    rimLight.position.set(-5.5, 3.2, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x8e95a6, 0.75);
    fillLight.position.set(0, -4.5, 3.5);
    scene.add(fillLight);

    // Procedural NOVA 3D model
    const model = createProductModel(productId);
    model.setFinish(finish);
    modelRef.current = model;
    scene.add(model.root);

    // Initial resting state (respects initial GSAP motionStateRef so frame 0 matches exact start)
    const initState = !isReducedMotion ? motionStateRef?.current : null;
    model.root.rotation.set(
      initState?.rotX ?? preset.baseRotX,
      initState?.rotY ?? preset.baseRotY,
      initState?.rotZ ?? 0
    );
    model.root.scale.setScalar(initState?.scale ?? preset.baseScale);
    if (typeof initState?.posY === 'number') {
      model.root.position.y = initState.posY;
    }
    if (typeof model.setExplode === 'function') {
      model.setExplode(initState?.explode ?? preset.baseExplode);
      if (mode === 'exploded' && isReducedMotion) {
        model.root.rotation.set(0.16, -0.78, 0);
        model.root.position.x = -0.36;
        model.setExplode(1);
      }
    }

    // Subtle pointer parallax (desktop non-scroll-scrubbed interactive stages)
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const enablePointer =
      interactive &&
      !isReducedMotion &&
      (mode === 'hero' || mode === 'cta' || mode === 'exploded');

    if (enablePointer) {
      container.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    // Handle context loss gracefully
    const handleContextLost = (event) => {
      event.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // Resize observer to keep aspect ratio sharp across breakpoints
    const renderSingleFrame = () => {
      renderer.render(scene, camera);
    };
    renderOnceRef.current = renderSingleFrame;

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(Math.round(entry.contentRect.width), 1);
      const nextH = Math.max(Math.round(entry.contentRect.height), 1);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2)
      );
      renderer.setSize(nextW, nextH, false);
      if (isReducedMotion) {
        renderSingleFrame();
      }
    });
    resizeObserver.observe(container);

      if (isReducedMotion) {
      renderSingleFrame();
      return () => {
        modelRef.current = null;
        renderOnceRef.current = null;
        resizeObserver.disconnect();
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        model.dispose();
        envRT.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    // Active animation loop (paused automatically when offscreen)
    let rafId = null;
    let isVisible = true;
    let currentExplode = mode === 'exploded' && motionStateRef?.current ? motionStateRef.current.explode ?? 0 : preset.baseExplode;
    let lastActivePiece = -1;
    const startTime = performance.now();

    // Reusable vectors for zero-GC 60fps camera tracking & 3D->2D callout projection
    const currentCamPos = camera.position.clone();
    const targetCamPos = camera.position.clone();
    const currentLookAt = new THREE.Vector3(0, -0.05, 0);
    const targetLookAt = new THREE.Vector3(0, -0.05, 0);
    const pieceWorldPos = new THREE.Vector3();
    const projectedNdc = new THREE.Vector3();

    const updateConnectedCallout = (activeIdx, opacity) => {
      if (!calloutRefs) return;
      const overlayEl = calloutRefs.overlay?.current;
      const pathEl = calloutRefs.path?.current;
      const dotEl = calloutRefs.dot?.current;
      const ringEl = calloutRefs.ring?.current;
      const cardEl = calloutRefs.card?.current;

      if (!overlayEl || !pathEl || !dotEl || !ringEl || !cardEl) return;

      const visible = activeIdx >= 0 && opacity > 0.01;
      overlayEl.style.opacity = visible ? String(opacity) : '0';
      if (!visible) return;

      const stageW = container.clientWidth || 1;
      const stageH = container.clientHeight || 1;
      const isCompact = stageW <= 768;

      // Project live 3D piece world position to exact 2D canvas coordinates
      projectedNdc.copy(pieceWorldPos).project(camera);
      const sx = Math.max(24, Math.min(stageW - 24, (projectedNdc.x * 0.5 + 0.5) * stageW));
      const sy = Math.max(24, Math.min(stageH - 24, (-projectedNdc.y * 0.5 + 0.5) * stageH));

      dotEl.setAttribute('cx', sx.toFixed(1));
      dotEl.setAttribute('cy', sy.toFixed(1));
      ringEl.setAttribute('cx', sx.toFixed(1));
      ringEl.setAttribute('cy', sy.toFixed(1));

      if (isCompact) {
        const cardW = Math.min(stageW - 32, 380);
        const cardH = cardEl.offsetHeight || 152;
        const cardX = (stageW - cardW) * 0.5;
        const cardY = Math.max(sy + 48, stageH - cardH - 24);
        const anchorEndX = stageW * 0.5;
        const anchorEndY = cardY - 8;
        const midY = sy + (anchorEndY - sy) * 0.55;

        cardEl.style.width = `${cardW}px`;
        cardEl.style.transform = `translate3d(${cardX.toFixed(1)}px, ${cardY.toFixed(1)}px, 0)`;
        pathEl.setAttribute(
          'd',
          `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${sx.toFixed(1)} ${midY.toFixed(1)} L ${anchorEndX.toFixed(1)} ${anchorEndY.toFixed(1)}`
        );
      } else {
        const cardW = Math.min(350, stageW * 0.32);
        const cardH = cardEl.offsetHeight || 156;
        const cardX = Math.min(
          stageW - cardW - 44,
          Math.max(sx + 135, stageW * 0.62)
        );
        const cardY = Math.max(
          92,
          Math.min(stageH - cardH - 36, sy - cardH * 0.42)
        );
        const lineEndX = cardX - 16;
        const lineEndY = cardY + 28;
        const elbowX = Math.min(lineEndX - 24, sx + 48);

        cardEl.style.width = `${cardW}px`;
        cardEl.style.transform = `translate3d(${cardX.toFixed(1)}px, ${cardY.toFixed(1)}px, 0)`;
        pathEl.setAttribute(
          'd',
          `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${elbowX.toFixed(1)} ${lineEndY.toFixed(1)} L ${lineEndX.toFixed(1)} ${lineEndY.toFixed(1)}`
        );
      }
    };

    const animate = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;

      // Smooth pointer damping
      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.06;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.06;

      const external = motionStateRef?.current;

      if (mode === 'reveal' && external) {
        // 100% scroll-driven choreography from GSAP ScrollTrigger
        model.root.rotation.y += (external.rotY - model.root.rotation.y) * 0.14;
        model.root.rotation.x += (external.rotX - model.root.rotation.x) * 0.14;
        model.root.rotation.z += ((external.rotZ || 0) - model.root.rotation.z) * 0.14;
        const targetScale = external.scale ?? 1;
        const nextScale = model.root.scale.x + (targetScale - model.root.scale.x) * 0.14;
        model.root.scale.setScalar(nextScale);
        model.root.position.y = -0.05;
        model.setExplode(external.explode ?? 0);
      } else if (mode === 'exploded') {
        const targetExplode =
          external && typeof external.explode === 'number'
            ? external.explode
            : preset.baseExplode;
        currentExplode += (targetExplode - currentExplode) * 0.15;
        model.setExplode(currentExplode);

        const nextActivePiece =
          external && typeof external.activePiece === 'number' ? external.activePiece : -1;
        if (nextActivePiece !== lastActivePiece) {
          lastActivePiece = nextActivePiece;
          model.setActivePiece(nextActivePiece);
        }

        const baseRotY =
          external && typeof external.rotY === 'number' ? external.rotY : preset.baseRotY;
        const baseRotX =
          external && typeof external.rotX === 'number' ? external.rotX : preset.baseRotX;
        const targetScale =
          external && typeof external.scale === 'number' ? external.scale : preset.baseScale;
        const targetPosY =
          external && typeof external.posY === 'number' ? external.posY : -0.05;

        const pointerMult = nextActivePiece >= 0 ? 0.06 : 0.12;
        const targetRotY = baseRotY + pointer.currentX * pointerMult;
        const targetRotX = baseRotX + pointer.currentY * (pointerMult * 0.5);

        model.root.rotation.y += (targetRotY - model.root.rotation.y) * 0.14;
        model.root.rotation.x += (targetRotX - model.root.rotation.x) * 0.14;
        const nextScale = model.root.scale.x + (targetScale - model.root.scale.x) * 0.14;
        model.root.scale.setScalar(nextScale);
        model.root.position.y += (targetPosY - model.root.position.y) * 0.14;

        // Balanced medium close-up camera tracking each component while keeping the
        // full headphone context visible (no cramped cropping), pulling back cleanly
        // to full centered studio framing for the intro and final 360° spin.
        const isCompact = (container.clientWidth || window.innerWidth) <= 768;
        const focusStrength =
          external && typeof external.focusZoom === 'number' ? external.focusZoom : 0;
        const isSmallModel = productId !== 'nova-pro';

        if (nextActivePiece >= 0 && focusStrength > 0.01 && model.getPieceWorldPosition(nextActivePiece, pieceWorldPos)) {
          if (isCompact) {
            targetLookAt.set(pieceWorldPos.x * 0.65, pieceWorldPos.y - 0.25, pieceWorldPos.z);
            targetCamPos.set(
              pieceWorldPos.x * 0.65 + 0.25,
              pieceWorldPos.y + 0.12,
              pieceWorldPos.z + (isSmallModel ? 4.35 : 4.95)
            );
          } else {
            targetLookAt.set(pieceWorldPos.x * 0.6 + 0.72, pieceWorldPos.y + 0.14, pieceWorldPos.z);
            targetCamPos.set(
              pieceWorldPos.x * 0.6 + 0.85,
              pieceWorldPos.y + 0.32,
              pieceWorldPos.z + (isSmallModel ? 3.85 : 4.45)
            );
          }
        } else {
          targetLookAt.set(0, -0.05, 0);
          targetCamPos.set(
            0,
            0.14,
            isCompact ? (isSmallModel ? 5.8 : 6.8) : isSmallModel ? 5.2 : 6.15
          );
        }

        currentCamPos.lerp(targetCamPos, 0.1);
        currentLookAt.lerp(targetLookAt, 0.1);
        camera.position.copy(currentCamPos);
        camera.lookAt(currentLookAt);

        const calloutOpacity =
          external && typeof external.calloutOpacity === 'number'
            ? external.calloutOpacity
            : 0;
        if (nextActivePiece >= 0) {
          model.getPieceWorldPosition(nextActivePiece, pieceWorldPos);
        }
        updateConnectedCallout(nextActivePiece, calloutOpacity);
      } else if (mode === 'cta') {
        // Slow luxury studio showcase turntable + gentle pointer parallax
        model.root.rotation.y = preset.baseRotY + elapsed * 0.22 + pointer.currentX * 0.35;
        model.root.rotation.x = preset.baseRotX + pointer.currentY * 0.14;
        model.root.position.y = -0.05 + Math.sin(elapsed * 1.1) * 0.035;
      } else {
        // Hero: subtle floating studio showcase + restrained pointer tilt
        const targetRotY =
          preset.baseRotY + Math.sin(elapsed * 0.65) * 0.12 + pointer.currentX * 0.26;
        const targetRotX =
          preset.baseRotX + Math.cos(elapsed * 0.48) * 0.035 + pointer.currentY * 0.14;
        model.root.rotation.y += (targetRotY - model.root.rotation.y) * 0.08;
        model.root.rotation.x += (targetRotX - model.root.rotation.x) * 0.08;
        model.root.position.y = -0.05 + Math.sin(elapsed * 1.15) * 0.04;
      }

      renderer.render(scene, camera);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && rafId === null) {
          animate();
        } else if (!isVisible && rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { rootMargin: '140px 0px' }
    );
    intersectionObserver.observe(container);

    animate();

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      if (enablePointer) {
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerleave', handlePointerLeave);
      }
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      modelRef.current = null;
      renderOnceRef.current = null;
      model.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [productId, mode, interactive, isReducedMotion, motionStateRef, calloutRefs, preset, webglFailed]);

  if (webglFailed) {
    return (
      <HeadphonesSvg
        view={preset.svgFallbackView}
        rimLight={preset.rimBoost}
        className={className}
        ariaLabel={ariaLabel}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      className={`headphones-3d headphones-3d--${mode} ${className}`.trim()}
    />
  );
}

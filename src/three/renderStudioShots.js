import * as THREE from 'three';
import { createNovaProModel, createStudioEnvironment } from './createNovaProModel.js';

/**
 * Curated studio camera presets for each editorial section.
 * All shots are rendered once via a single temporary offscreen WebGLRenderer
 * that is immediately disposed, keeping active GPU contexts to zero.
 */
const SHOT_PRESETS = {
  side: {
    width: 780,
    height: 960,
    cameraPos: [0, 0.04, 5.25],
    lookAt: [0, -0.06, 0],
    rotX: 0.04,
    rotY: -1.52,
    rotZ: 0,
    explode: 0,
    rimBoost: false,
  },
  spatial: {
    width: 960,
    height: 960,
    cameraPos: [0, -0.18, 5.4],
    lookAt: [0, 0.02, 0],
    rotX: -0.12,
    rotY: -0.26,
    rotZ: 0,
    explode: 0,
    rimBoost: true,
  },
  immersion: {
    width: 960,
    height: 960,
    cameraPos: [0, 0.08, 4.9],
    lookAt: [0, -0.05, 0],
    rotX: 0.06,
    rotY: 0.42,
    rotZ: 0,
    explode: 0,
    rimBoost: true,
  },
  metallic: {
    width: 920,
    height: 920,
    cameraPos: [0.25, 0.14, 4.8],
    lookAt: [0.1, -0.12, 0],
    rotX: 0.12,
    rotY: -0.68,
    rotZ: -0.04,
    explode: 0,
    rimBoost: true,
  },
  detail: {
    width: 920,
    height: 920,
    cameraPos: [1.45, -0.28, 2.25],
    lookAt: [0.98, -0.58, 0.08],
    rotX: 0.16,
    rotY: -0.52,
    rotZ: 0.06,
    explode: 0,
    rimBoost: true,
  },
  ergonomics: {
    width: 920,
    height: 820,
    cameraPos: [0.15, 0.42, 5.15],
    lookAt: [0, -0.04, 0],
    rotX: 0.18,
    rotY: -1.18,
    rotZ: 0,
    explode: 0,
    rimBoost: false,
  },
};

let cachedShotsPromise = null;

/**
 * Renders all studio shots in one single offscreen WebGL pass and caches
 * their PNG data URLs in memory for the lifetime of the session.
 */
export function getStudioShots() {
  if (cachedShotsPromise) {
    return cachedShotsPromise;
  }

  cachedShotsPromise = new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve(null);
      return;
    }

    let renderer = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
    } catch {
      resolve(null);
      return;
    }

    renderer.setPixelRatio(1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const envStandard = createStudioEnvironment(renderer, false);
    const envRim = createStudioEnvironment(renderer, true);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4.5, 5.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd8e2f5, 2.4);
    rimLight.position.set(-5.5, 3.2, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x8e95a6, 0.85);
    fillLight.position.set(0, -4.5, 3.5);
    scene.add(fillLight);

    const model = createNovaProModel();
    scene.add(model.root);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    const results = {};

    try {
      Object.entries(SHOT_PRESETS).forEach(([name, preset]) => {
        renderer.setSize(preset.width, preset.height, false);
        renderer.toneMappingExposure = preset.rimBoost ? 1.28 : 1.14;
        scene.environment = preset.rimBoost ? envRim.texture : envStandard.texture;
        rimLight.intensity = preset.rimBoost ? 3.2 : 2.1;

        camera.aspect = preset.width / preset.height;
        camera.position.set(...preset.cameraPos);
        camera.lookAt(...preset.lookAt);
        camera.updateProjectionMatrix();

        model.root.rotation.set(preset.rotX, preset.rotY, preset.rotZ);
        model.setExplode(preset.explode);
        model.root.updateMatrixWorld(true);

        renderer.render(scene, camera);
        results[name] = {
          src: renderer.domElement.toDataURL('image/png'),
          width: preset.width,
          height: preset.height,
        };
      });
    } catch {
      // Fallback gracefully to SVG if toDataURL fails
      model.dispose();
      envStandard.dispose();
      envRim.dispose();
      renderer.dispose();
      resolve(null);
      return;
    }

    // Immediately free the temporary WebGL context and all GPU resources
    model.dispose();
    envStandard.dispose();
    envRim.dispose();
    renderer.dispose();

    resolve(results);
  });

  return cachedShotsPromise;
}

import * as THREE from 'three';
import { createNovaProModel, createStudioEnvironment } from './createNovaProModel.js';
import { createProductModel } from './createEcosystemModels.js';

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

const cachedShotsMap = new Map();

/**
 * Renders all 6 editorial studio shots for a given NOVA product in one single
 * temporary offscreen WebGL pass and caches the PNG data URLs per productId.
 */
export function getStudioShots(productId = 'nova-pro') {
  if (cachedShotsMap.has(productId)) {
    return cachedShotsMap.get(productId);
  }

  const promise = new Promise((resolve) => {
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

    const model = createProductModel(productId);
    scene.add(model.root);

    // Compact products sit slightly closer to the studio camera for lush editorial framing
    const zScale = productId === 'nova-pro' ? 1 : productId === 'nova-buds' ? 0.76 : 0.82;
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    const results = {};

    try {
      Object.entries(SHOT_PRESETS).forEach(([name, preset]) => {
        renderer.setSize(preset.width, preset.height, false);
        renderer.toneMappingExposure = preset.rimBoost ? 1.28 : 1.14;
        scene.environment = preset.rimBoost ? envRim.texture : envStandard.texture;
        rimLight.intensity = preset.rimBoost ? 3.2 : 2.1;

        camera.aspect = preset.width / preset.height;
        const [cx, cy, cz] = preset.cameraPos;
        const [lx, ly, lz] =
          name === 'detail' && productId !== 'nova-pro' ? [0.22, 0.08, 0.1] : preset.lookAt;
        camera.position.set(
          name === 'detail' && productId !== 'nova-pro' ? 0.75 : cx * zScale,
          name === 'detail' && productId !== 'nova-pro' ? 0.25 : cy,
          cz * zScale
        );
        camera.lookAt(lx, ly, lz);
        camera.updateProjectionMatrix();

        model.root.rotation.set(preset.rotX, preset.rotY, preset.rotZ);
        if (typeof model.setExplode === 'function') {
          model.setExplode(preset.explode);
        }
        model.root.updateMatrixWorld(true);

        renderer.render(scene, camera);
        results[name] = {
          src: renderer.domElement.toDataURL('image/png'),
          width: preset.width,
          height: preset.height,
        };
      });
    } catch {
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

  cachedShotsMap.set(productId, promise);
  return promise;
}

const CATALOG_PRESETS = {
  'nova-pro': { cameraZ: 6.2, rotX: 0.08, rotY: -0.45 },
  'nova-buds': { cameraZ: 4.5, rotX: 0.14, rotY: -0.35 },
  'nova-sound': { cameraZ: 4.9, rotX: 0.24, rotY: -0.4 },
  'nova-dac': { cameraZ: 4.9, rotX: 0.14, rotY: -0.48 },
};

let cachedCatalogPromise = null;

/**
 * Renders studio showcase PNGs for all 4 NOVA ecosystem products in a single
 * temporary offscreen WebGL pass (0 persistent WebGL contexts on the Store Home).
 */
export function getCatalogShots() {
  if (cachedCatalogPromise) {
    return cachedCatalogPromise;
  }

  cachedCatalogPromise = new Promise((resolve) => {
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

    const width = 760;
    const height = 760;
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const envRT = createStudioEnvironment(renderer, true);
    scene.environment = envRT.texture;

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4.5, 5.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd8e2f5, 2.8);
    rimLight.position.set(-5.5, 3.2, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x8e95a6, 0.9);
    fillLight.position.set(0, -4.5, 3.5);
    scene.add(fillLight);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    const results = {};

    try {
      Object.entries(CATALOG_PRESETS).forEach(([productId, preset]) => {
        const model = createProductModel(productId);
        scene.add(model.root);
        camera.position.set(0, 0.04, preset.cameraZ);
        camera.lookAt(0, 0, 0);
        model.root.rotation.set(preset.rotX, preset.rotY, 0);
        model.root.updateMatrixWorld(true);

        renderer.render(scene, camera);
        results[productId] = {
          src: renderer.domElement.toDataURL('image/png'),
          width,
          height,
        };

        scene.remove(model.root);
        model.dispose();
      });
    } catch {
      envRT.dispose();
      renderer.dispose();
      resolve(null);
      return;
    }

    envRT.dispose();
    renderer.dispose();
    resolve(results);
  });

  return cachedCatalogPromise;
}

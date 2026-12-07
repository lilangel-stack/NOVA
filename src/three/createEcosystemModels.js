import * as THREE from 'three';
import { createNovaProModel } from './createNovaProModel.js';

const FINISH_PALETTES = {
  silver: {
    metal: 0xd8dae0,
    metalBright: 0xecedf2,
    roughness: 0.22,
  },
  graphite: {
    metal: 0x3b3f48,
    metalBright: 0x5d6372,
    roughness: 0.28,
  },
};

function createWovenMeshTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1b1d22';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 6) {
    for (let x = 0; x < size; x += 6) {
      const bright = (x + y) % 12 === 0;
      ctx.fillStyle = bright ? '#353842' : '#101115';
      ctx.fillRect(x, y, 3, 3);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 10);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Procedural PBR 3D model for NOVA BUDS (open charging case + floating metallic earbuds).
 */
function createNovaBudsModel() {
  const root = new THREE.Group();
  const geometries = [];
  const materials = [];
  const trackG = (g) => (geometries.push(g), g);
  const trackM = (m) => (materials.push(m), m);

  const metalMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metal,
      metalness: 0.92,
      roughness: 0.22,
    })
  );
  const metalBrightMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metalBright,
      metalness: 0.96,
      roughness: 0.14,
    })
  );
  const caseDarkMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x17181d,
      metalness: 0.2,
      roughness: 0.56,
    })
  );
  const siliconeMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x121317,
      metalness: 0.04,
      roughness: 0.85,
    })
  );
  const ledMat = trackM(new THREE.MeshBasicMaterial({ color: 0xe8ecf7 }));

  // Charging case base (sculpted rounded pill)
  const caseGroup = new THREE.Group();
  caseGroup.position.set(0, -0.58, -0.1);
  root.add(caseGroup);

  const baseGeom = trackG(new THREE.CapsuleGeometry(0.62, 0.72, 16, 32));
  const baseMesh = new THREE.Mesh(baseGeom, caseDarkMat);
  baseMesh.rotation.z = Math.PI / 2;
  baseMesh.scale.set(0.88, 1, 0.62);
  caseGroup.add(baseMesh);

  // Metallic waist accent band around charging case
  const collarGeom = trackG(new THREE.TorusGeometry(0.64, 0.028, 14, 48));
  const collarMesh = new THREE.Mesh(collarGeom, metalMat);
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.scale.set(1.42, 0.62, 1);
  collarMesh.position.y = 0.08;
  caseGroup.add(collarMesh);

  // Subtle front status LED
  const ledMesh = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.026, 12, 12)), ledMat);
  ledMesh.position.set(0, -0.02, 0.39);
  caseGroup.add(ledMesh);

  // Open sculpted lid tilted back
  const lidMesh = new THREE.Mesh(
    trackG(new THREE.CapsuleGeometry(0.54, 0.66, 14, 28)),
    metalMat
  );
  lidMesh.rotation.z = Math.PI / 2;
  lidMesh.scale.set(0.52, 1, 0.54);
  lidMesh.position.set(0, 0.42, -0.32);
  lidMesh.rotation.x = -0.58;
  caseGroup.add(lidMesh);

  // Floating Left & Right Earbuds above the case
  const buildBud = (side) => {
    const bud = new THREE.Group();
    bud.position.set(side * 0.68, 0.42, 0.18);
    bud.rotation.set(0.18, side * -0.45, side * -0.18);

    // Metallic sculpted stem
    const stem = new THREE.Mesh(
      trackG(new THREE.CylinderGeometry(0.075, 0.058, 0.72, 24)),
      metalBrightMat
    );
    stem.position.y = -0.26;
    bud.add(stem);

    // Acoustic head chamber
    const head = new THREE.Mesh(
      trackG(new THREE.SphereGeometry(0.24, 28, 20)),
      metalMat
    );
    head.scale.set(1.15, 0.96, 0.92);
    head.position.set(side * -0.06, 0.12, 0.05);
    bud.add(head);

    // Dark acoustic sensor face
    const sensor = new THREE.Mesh(
      trackG(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 24)),
      caseDarkMat
    );
    sensor.rotation.z = Math.PI / 2;
    sensor.position.set(side * 0.14, 0.12, 0.05);
    bud.add(sensor);

    // Contoured silicone ear tip
    const tip = new THREE.Mesh(
      trackG(new THREE.SphereGeometry(0.16, 20, 16)),
      siliconeMat
    );
    tip.scale.set(1.25, 0.88, 0.88);
    tip.position.set(side * -0.26, 0.1, 0.12);
    bud.add(tip);

    return bud;
  };

  root.add(buildBud(-1));
  root.add(buildBud(1));

  const setFinish = (finishId = 'silver') => {
    const p = FINISH_PALETTES[finishId] || FINISH_PALETTES.silver;
    metalMat.color.setHex(p.metal);
    metalMat.roughness = p.roughness;
    metalBrightMat.color.setHex(p.metalBright);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return { root, setFinish, dispose };
}

/**
 * Procedural PBR 3D model for NOVA SOUND (360° architectural spatial speaker).
 */
function createNovaSoundModel() {
  const root = new THREE.Group();
  const geometries = [];
  const materials = [];
  const textures = [];
  const trackG = (g) => (geometries.push(g), g);
  const trackM = (m) => (materials.push(m), m);
  const trackT = (t) => (textures.push(t), t);

  const meshTex = trackT(createWovenMeshTexture());

  const metalMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metal,
      metalness: 0.92,
      roughness: 0.22,
    })
  );
  const metalBrightMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metalBright,
      metalness: 0.96,
      roughness: 0.14,
    })
  );
  const acousticBodyMat = trackM(
    new THREE.MeshStandardMaterial({
      map: meshTex,
      bumpMap: meshTex,
      bumpScale: 0.02,
      metalness: 0.18,
      roughness: 0.78,
    })
  );
  const glassTopMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x0d0e12,
      metalness: 0.5,
      roughness: 0.15,
    })
  );
  const haloMat = trackM(new THREE.MeshBasicMaterial({ color: 0xdce4f5 }));

  // Main cylindrical acoustic mesh body
  const body = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.92, 0.96, 1.88, 64)),
    acousticBodyMat
  );
  root.add(body);

  // Machined anodized aluminum top collar ring
  const topRing = new THREE.Mesh(
    trackG(new THREE.TorusGeometry(0.9, 0.065, 20, 64)),
    metalMat
  );
  topRing.rotation.x = Math.PI / 2;
  topRing.position.y = 0.94;
  root.add(topRing);

  // Dark recessed touch control surface
  const topGlass = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.86, 0.86, 0.04, 56)),
    glassTopMat
  );
  topGlass.position.y = 0.95;
  root.add(topGlass);

  // Subtle glowing spatial status halo on top control deck
  const halo = new THREE.Mesh(
    trackG(new THREE.TorusGeometry(0.32, 0.014, 12, 48)),
    haloMat
  );
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 0.975;
  root.add(halo);

  // Brushed anodized aluminum base plinth
  const base = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.94, 0.88, 0.2, 64)),
    metalBrightMat
  );
  base.position.y = -1.02;
  root.add(base);

  root.rotation.x = 0.24;

  const setFinish = (finishId = 'silver') => {
    const p = FINISH_PALETTES[finishId] || FINISH_PALETTES.silver;
    metalMat.color.setHex(p.metal);
    metalMat.roughness = p.roughness;
    metalBrightMat.color.setHex(p.metalBright);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return { root, setFinish, dispose };
}

/**
 * Procedural PBR 3D model for NOVA DAC (monolithic CNC aluminum Hi-Fi amplifier).
 */
function createNovaDacModel() {
  const root = new THREE.Group();
  const geometries = [];
  const materials = [];
  const trackG = (g) => (geometries.push(g), g);
  const trackM = (m) => (materials.push(m), m);

  const metalMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metal,
      metalness: 0.93,
      roughness: 0.21,
    })
  );
  const metalBrightMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metalBright,
      metalness: 0.96,
      roughness: 0.14,
    })
  );
  const glassMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x0b0c10,
      metalness: 0.45,
      roughness: 0.14,
    })
  );
  const darkPortMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x15161b,
      metalness: 0.6,
      roughness: 0.35,
    })
  );
  const oledBarMat = trackM(new THREE.MeshBasicMaterial({ color: 0xe6ecf8 }));

  // Monolithic CNC aluminum body
  const chassis = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(1.52, 2.26, 0.34)),
    metalMat
  );
  root.add(chassis);

  // Subtle chamfered front bezel plate
  const frontBezel = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(1.38, 2.1, 0.04)),
    metalBrightMat
  );
  frontBezel.position.z = 0.175;
  root.add(frontBezel);

  // Recessed obsidian OLED status glass panel
  const screen = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(1.08, 0.72, 0.03)),
    glassMat
  );
  screen.position.set(0, 0.46, 0.19);
  root.add(screen);

  // Minimalist Hi-Res audio level indicator bars on OLED
  [-0.3, -0.15, 0, 0.15, 0.3].forEach((x, idx) => {
    const h = [0.16, 0.28, 0.36, 0.24, 0.18][idx];
    const bar = new THREE.Mesh(
      trackG(new THREE.BoxGeometry(0.055, h, 0.01)),
      oledBarMat
    );
    bar.position.set(x, 0.44, 0.21);
    root.add(bar);
  });

  // Iconic knurled rotary volume dial on right side
  const dialGroup = new THREE.Group();
  dialGroup.position.set(0.84, 0.52, 0);
  root.add(dialGroup);

  const dialCore = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.24, 0.24, 0.26, 36)),
    metalBrightMat
  );
  dialCore.rotation.z = Math.PI / 2;
  dialGroup.add(dialCore);

  // Balanced 4.4mm & 3.5mm audio jacks on top edge
  [-0.32, 0.22].forEach((x, idx) => {
    const r = idx === 0 ? 0.095 : 0.075;
    const jack = new THREE.Mesh(
      trackG(new THREE.CylinderGeometry(r, r, 0.06, 24)),
      darkPortMat
    );
    jack.position.set(x, 1.14, 0);
    root.add(jack);
  });

  root.rotation.set(0.14, -0.45, 0.04);

  const setFinish = (finishId = 'silver') => {
    const p = FINISH_PALETTES[finishId] || FINISH_PALETTES.silver;
    metalMat.color.setHex(p.metal);
    metalMat.roughness = p.roughness;
    metalBrightMat.color.setHex(p.metalBright);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return { root, setFinish, dispose };
}

/**
 * Unified factory returning the procedural PBR 3D model for any NOVA product.
 */
export function createProductModel(productId) {
  if (productId === 'nova-buds') return createNovaBudsModel();
  if (productId === 'nova-sound') return createNovaSoundModel();
  if (productId === 'nova-dac') return createNovaDacModel();
  return createNovaProModel();
}

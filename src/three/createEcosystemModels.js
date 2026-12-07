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

const HIGHLIGHT_COLOR = new THREE.Color(0x9fb2d8);
const NEUTRAL_COLOR = new THREE.Color(0x000000);

function smoothRange(value, min, max) {
  const t = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return t * t * (3 - 2 * t);
}

function createAnchor(parent, x, y, z) {
  const marker = new THREE.Object3D();
  marker.position.set(x, y, z);
  parent.add(marker);
  return marker;
}

function applyPieceHighlight(pieceMaterials, activeIndex) {
  Object.entries(pieceMaterials).forEach(([key, mats]) => {
    const isHighlighted = Number(key) === activeIndex;
    mats.forEach((mat) => {
      if ('emissive' in mat) {
        mat.emissive.copy(isHighlighted ? HIGHLIGHT_COLOR : NEUTRAL_COLOR);
        mat.emissiveIntensity = isHighlighted ? 0.26 : 0;
      }
    });
  });
}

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
 * Procedural PBR 3D model for NOVA BUDS with 4-piece vertical/radial scroll disassembly:
 * 0 = Tapa magnética de aluminio anodizado
 * 1 = Tallos metálicos con sensores táctiles
 * 2 = Cámaras acústicas y transductores de 11 mm
 * 3 = Almohadillas de silicona y estuche de carga inalámbrica
 */
function createNovaBudsModel() {
  const root = new THREE.Group();
  const geometries = [];
  const materials = [];
  const trackG = (g) => (geometries.push(g), g);
  const trackM = (m) => (materials.push(m), m);

  const makeMetal = () =>
    trackM(
      new THREE.MeshStandardMaterial({
        color: FINISH_PALETTES.silver.metal,
        metalness: 0.92,
        roughness: 0.22,
      })
    );
  const makeMetalBright = () =>
    trackM(
      new THREE.MeshStandardMaterial({
        color: FINISH_PALETTES.silver.metalBright,
        metalness: 0.96,
        roughness: 0.14,
      })
    );

  const lidMat = makeMetal();
  const stemMat = makeMetalBright();
  const chamberMat = makeMetal();
  const collarMat = makeMetal();

  const caseDarkMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x17181d,
      metalness: 0.2,
      roughness: 0.56,
    })
  );
  const siliconeMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x131419,
      metalness: 0.05,
      roughness: 0.85,
    })
  );
  const driverInnerMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0xc2c7d4,
      metalness: 0.9,
      roughness: 0.2,
    })
  );
  const ledMat = trackM(new THREE.MeshBasicMaterial({ color: 0xe8ecf7 }));

  const pieceMaterials = {
    0: [lidMat],
    1: [stemMat],
    2: [chamberMat, driverInnerMat],
    3: [caseDarkMat, siliconeMat, collarMat],
  };

  // Piece 3: Charging case base + collar
  const caseGroup = new THREE.Group();
  caseGroup.position.set(0, -0.58, -0.1);
  root.add(caseGroup);

  const baseMesh = new THREE.Mesh(
    trackG(new THREE.CapsuleGeometry(0.62, 0.72, 16, 32)),
    caseDarkMat
  );
  baseMesh.rotation.z = Math.PI / 2;
  baseMesh.scale.set(0.88, 1, 0.62);
  caseGroup.add(baseMesh);

  const collarMesh = new THREE.Mesh(
    trackG(new THREE.TorusGeometry(0.64, 0.028, 14, 48)),
    collarMat
  );
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.scale.set(1.42, 0.62, 1);
  collarMesh.position.y = 0.08;
  caseGroup.add(collarMesh);

  const ledMesh = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.026, 12, 12)), ledMat);
  ledMesh.position.set(0, -0.02, 0.39);
  caseGroup.add(ledMesh);

  // Piece 0: Magnetic anodized aluminum lid
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, -0.16, -0.42);
  root.add(lidGroup);

  const lidMesh = new THREE.Mesh(
    trackG(new THREE.CapsuleGeometry(0.54, 0.66, 14, 28)),
    lidMat
  );
  lidMesh.rotation.z = Math.PI / 2;
  lidMesh.scale.set(0.52, 1, 0.54);
  lidMesh.rotation.x = -0.58;
  lidGroup.add(lidMesh);

  // Earbuds split into Piece 1 (stems), Piece 2 (acoustic chambers + drivers), Piece 3 (tips)
  const stemGroups = [];
  const chamberGroups = [];
  const tipGroups = [];

  [-1, 1].forEach((side) => {
    const budRoot = new THREE.Group();
    budRoot.position.set(side * 0.66, 0.44, 0.16);
    budRoot.rotation.set(0.18, side * -0.42, side * -0.16);
    root.add(budRoot);

    const stemGroup = new THREE.Group();
    budRoot.add(stemGroup);
    const stem = new THREE.Mesh(
      trackG(new THREE.CylinderGeometry(0.075, 0.058, 0.72, 24)),
      stemMat
    );
    stem.position.y = -0.26;
    stemGroup.add(stem);
    stemGroups.push({ side, group: stemGroup });

    const chamberGroup = new THREE.Group();
    budRoot.add(chamberGroup);
    const head = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.24, 28, 20)), chamberMat);
    head.scale.set(1.15, 0.96, 0.92);
    head.position.set(side * -0.06, 0.12, 0.05);
    chamberGroup.add(head);

    const driverCore = new THREE.Mesh(
      trackG(new THREE.CylinderGeometry(0.14, 0.12, 0.08, 24)),
      driverInnerMat
    );
    driverCore.rotation.z = Math.PI / 2;
    driverCore.position.set(side * -0.18, 0.11, 0.08);
    chamberGroup.add(driverCore);

    const sensor = new THREE.Mesh(
      trackG(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 24)),
      caseDarkMat
    );
    sensor.rotation.z = Math.PI / 2;
    sensor.position.set(side * 0.14, 0.12, 0.05);
    chamberGroup.add(sensor);
    chamberGroups.push({ side, group: chamberGroup });

    const tipGroup = new THREE.Group();
    budRoot.add(tipGroup);
    const tip = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.16, 20, 16)), siliconeMat);
    tip.scale.set(1.25, 0.88, 0.88);
    tip.position.set(side * -0.26, 0.1, 0.12);
    tipGroup.add(tip);
    tipGroups.push({ side, group: tipGroup });
  });

  const anchors = [
    createAnchor(lidGroup, 0.25, 0.15, 0.22),
    createAnchor(stemGroups[1].group, 0.08, -0.28, 0.1),
    createAnchor(chamberGroups[1].group, 0.12, 0.16, 0.18),
    createAnchor(caseGroup, 0.45, 0.05, 0.35),
  ];

  const setExplode = (progress) => {
    const p = Math.max(0, Math.min(1, progress));
    const p0 = smoothRange(p, 0.04, 0.3);
    const p1 = smoothRange(p, 0.22, 0.52);
    const p2 = smoothRange(p, 0.46, 0.76);
    const p3 = smoothRange(p, 0.68, 0.96);

    lidGroup.position.y = -0.16 + p0 * 0.72;
    lidGroup.position.z = -0.42 - p0 * 0.35;

    stemGroups.forEach(({ side, group }) => {
      group.position.x = side * (p1 * 0.42);
      group.position.y = -p1 * 0.18;
    });

    chamberGroups.forEach(({ group }) => {
      group.position.y = p2 * 0.48;
      group.position.z = p2 * 0.22;
    });

    tipGroups.forEach(({ side, group }) => {
      group.position.x = side * (-p3 * 0.42);
      group.position.y = p2 * 0.48;
    });
    caseGroup.position.y = -0.58 - p3 * 0.34;
  };

  const setActivePiece = (activeIdx) => applyPieceHighlight(pieceMaterials, activeIdx);

  const getPieceWorldPosition = (pieceIndex, target) => {
    const anchor = anchors[pieceIndex];
    if (!anchor) return false;
    root.updateMatrixWorld(true);
    anchor.getWorldPosition(target);
    return true;
  };

  const setFinish = (finishId = 'silver') => {
    const p = FINISH_PALETTES[finishId] || FINISH_PALETTES.silver;
    [lidMat, chamberMat, collarMat].forEach((m) => {
      m.color.setHex(p.metal);
      m.roughness = p.roughness;
    });
    stemMat.color.setHex(p.metalBright);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return { root, setExplode, setActivePiece, getPieceWorldPosition, setFinish, dispose };
}

/**
 * Procedural PBR 3D model for NOVA SOUND with 4-piece vertical architectural disassembly:
 * 0 = Anillo táctil superior y halo espacial
 * 1 = Matriz de tweeters omnidireccionales 360°
 * 2 = Woofer de largo alcance y núcleo DSP
 * 3 = Cuerpo de malla acústica y base de aluminio CNC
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

  const topMetalMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metal,
      metalness: 0.92,
      roughness: 0.22,
    })
  );
  const baseMetalMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metalBright,
      metalness: 0.96,
      roughness: 0.14,
    })
  );
  const tweeterMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0xd0d4de,
      metalness: 0.92,
      roughness: 0.18,
    })
  );
  const wooferMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x252832,
      metalness: 0.62,
      roughness: 0.34,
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

  const pieceMaterials = {
    0: [topMetalMat, glassTopMat],
    1: [tweeterMat],
    2: [wooferMat],
    3: [acousticBodyMat, baseMetalMat],
  };

  // Piece 0: Top machined control ring + touch glass + halo
  const topCapGroup = new THREE.Group();
  topCapGroup.position.y = 0.94;
  root.add(topCapGroup);

  const topRing = new THREE.Mesh(
    trackG(new THREE.TorusGeometry(0.9, 0.065, 20, 64)),
    topMetalMat
  );
  topRing.rotation.x = Math.PI / 2;
  topCapGroup.add(topRing);

  const topGlass = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.86, 0.86, 0.04, 56)),
    glassTopMat
  );
  topGlass.position.y = 0.01;
  topCapGroup.add(topGlass);

  const halo = new THREE.Mesh(trackG(new THREE.TorusGeometry(0.32, 0.014, 12, 48)), haloMat);
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 0.035;
  topCapGroup.add(halo);

  // Piece 1: Omnidirectional 360° tweeter array (internal, rises out on explode)
  const tweeterGroup = new THREE.Group();
  tweeterGroup.position.y = 0.42;
  root.add(tweeterGroup);

  const tweeterHub = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.62, 0.66, 0.24, 48)),
    wooferMat
  );
  tweeterGroup.add(tweeterHub);

  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    const dome = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.14, 20, 14)), tweeterMat);
    dome.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62);
    tweeterGroup.add(dome);
  }

  // Piece 2: Long-throw woofer + acoustic waveguide core
  const wooferGroup = new THREE.Group();
  wooferGroup.position.y = -0.15;
  root.add(wooferGroup);

  const wooferCone = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.58, 0.34, 0.42, 48)),
    wooferMat
  );
  wooferGroup.add(wooferCone);

  const wooferRing = new THREE.Mesh(
    trackG(new THREE.TorusGeometry(0.58, 0.045, 16, 48)),
    tweeterMat
  );
  wooferRing.rotation.x = Math.PI / 2;
  wooferRing.position.y = 0.2;
  wooferGroup.add(wooferRing);

  // Piece 3: Acoustic mesh sleeve + CNC aluminum plinth base
  const bodyBaseGroup = new THREE.Group();
  root.add(bodyBaseGroup);

  const body = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.92, 0.96, 1.88, 64, 1, true)),
    acousticBodyMat
  );
  bodyBaseGroup.add(body);

  const base = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.94, 0.88, 0.2, 64)),
    baseMetalMat
  );
  base.position.y = -1.02;
  bodyBaseGroup.add(base);

  const anchors = [
    createAnchor(topCapGroup, 0.55, 0.05, 0.55),
    createAnchor(tweeterGroup, 0.58, 0.05, 0.45),
    createAnchor(wooferGroup, 0.52, 0.05, 0.4),
    createAnchor(bodyBaseGroup, 0.65, -0.78, 0.58),
  ];

  const setExplode = (progress) => {
    const p = Math.max(0, Math.min(1, progress));
    const p0 = smoothRange(p, 0.04, 0.3);
    const p1 = smoothRange(p, 0.22, 0.52);
    const p2 = smoothRange(p, 0.46, 0.76);
    const p3 = smoothRange(p, 0.68, 0.96);

    topCapGroup.position.y = 0.94 + p0 * 1.15;
    tweeterGroup.position.y = 0.42 + p1 * 0.96;
    wooferGroup.position.y = -0.15 + p2 * 0.74;
    bodyBaseGroup.position.y = -p3 * 0.58;
  };

  const setActivePiece = (activeIdx) => applyPieceHighlight(pieceMaterials, activeIdx);

  const getPieceWorldPosition = (pieceIndex, target) => {
    const anchor = anchors[pieceIndex];
    if (!anchor) return false;
    root.updateMatrixWorld(true);
    anchor.getWorldPosition(target);
    return true;
  };

  const setFinish = (finishId = 'silver') => {
    const p = FINISH_PALETTES[finishId] || FINISH_PALETTES.silver;
    topMetalMat.color.setHex(p.metal);
    topMetalMat.roughness = p.roughness;
    baseMetalMat.color.setHex(p.metalBright);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return { root, setExplode, setActivePiece, getPieceWorldPosition, setFinish, dispose };
}

/**
 * Procedural PBR 3D model for NOVA DAC with 4-piece Z/X-axis layered disassembly:
 * 0 = Cristal OLED y panel frontal biselado
 * 1 = Dial rotatorio mecanizado de precisión
 * 2 = Placa DAC dual 32-bit / DSD256
 * 3 = Chasis monolítico de aluminio CNC y salidas balanceadas
 */
function createNovaDacModel() {
  const root = new THREE.Group();
  const geometries = [];
  const materials = [];
  const trackG = (g) => (geometries.push(g), g);
  const trackM = (m) => (materials.push(m), m);

  const chassisMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metal,
      metalness: 0.93,
      roughness: 0.21,
    })
  );
  const frontBezelMat = trackM(
    new THREE.MeshStandardMaterial({
      color: FINISH_PALETTES.silver.metalBright,
      metalness: 0.96,
      roughness: 0.14,
    })
  );
  const dialMat = trackM(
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
  const pcbMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0x131823,
      metalness: 0.42,
      roughness: 0.36,
    })
  );
  const chipMat = trackM(
    new THREE.MeshStandardMaterial({
      color: 0xc5cad6,
      metalness: 0.92,
      roughness: 0.2,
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

  const pieceMaterials = {
    0: [frontBezelMat, glassMat],
    1: [dialMat],
    2: [pcbMat, chipMat],
    3: [chassisMat, darkPortMat],
  };

  // Piece 3: Monolithic CNC aluminum body + balanced jacks
  const chassisGroup = new THREE.Group();
  root.add(chassisGroup);

  const chassis = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(1.52, 2.26, 0.34)),
    chassisMat
  );
  chassisGroup.add(chassis);

  [-0.32, 0.22].forEach((x, idx) => {
    const r = idx === 0 ? 0.095 : 0.075;
    const jack = new THREE.Mesh(
      trackG(new THREE.CylinderGeometry(r, r, 0.06, 24)),
      darkPortMat
    );
    jack.position.set(x, 1.14, 0);
    chassisGroup.add(jack);
  });

  // Piece 2: Internal Dual 32-bit DAC circuit board (revealed forward on explode)
  const pcbGroup = new THREE.Group();
  pcbGroup.position.z = 0.04;
  root.add(pcbGroup);

  const pcb = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.26, 1.94, 0.06)), pcbMat);
  pcbGroup.add(pcb);

  [-0.28, 0.28].forEach((yOff) => {
    const chip = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.42, 0.34, 0.09)), chipMat);
    chip.position.set(0, yOff, 0.03);
    pcbGroup.add(chip);
  });

  // Piece 0: Front beveled plate + OLED screen
  const frontGroup = new THREE.Group();
  frontGroup.position.z = 0.175;
  root.add(frontGroup);

  const frontBezel = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(1.38, 2.1, 0.04)),
    frontBezelMat
  );
  frontGroup.add(frontBezel);

  const screen = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.08, 0.72, 0.03)), glassMat);
  screen.position.set(0, 0.46, 0.015);
  frontGroup.add(screen);

  [-0.3, -0.15, 0, 0.15, 0.3].forEach((x, idx) => {
    const h = [0.16, 0.28, 0.36, 0.24, 0.18][idx];
    const bar = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.055, h, 0.01)), oledBarMat);
    bar.position.set(x, 0.44, 0.035);
    frontGroup.add(bar);
  });

  // Piece 1: Precision knurled rotary volume dial
  const dialGroup = new THREE.Group();
  dialGroup.position.set(0.84, 0.52, 0);
  root.add(dialGroup);

  const dialCore = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.24, 0.24, 0.26, 36)),
    dialMat
  );
  dialCore.rotation.z = Math.PI / 2;
  dialGroup.add(dialCore);

  const anchors = [
    createAnchor(frontGroup, 0.28, 0.38, 0.08),
    createAnchor(dialGroup, 0.14, 0.08, 0.14),
    createAnchor(pcbGroup, 0.24, -0.18, 0.1),
    createAnchor(chassisGroup, 0.35, -0.58, 0.18),
  ];

  const setExplode = (progress) => {
    const p = Math.max(0, Math.min(1, progress));
    const p0 = smoothRange(p, 0.04, 0.3);
    const p1 = smoothRange(p, 0.22, 0.52);
    const p2 = smoothRange(p, 0.46, 0.76);
    const p3 = smoothRange(p, 0.68, 0.96);

    frontGroup.position.z = 0.175 + p0 * 1.18;
    dialGroup.position.x = 0.84 + p1 * 0.72;
    pcbGroup.position.z = 0.04 + p2 * 0.58;
    chassisGroup.position.z = -p3 * 0.45;
  };

  const setActivePiece = (activeIdx) => applyPieceHighlight(pieceMaterials, activeIdx);

  const getPieceWorldPosition = (pieceIndex, target) => {
    const anchor = anchors[pieceIndex];
    if (!anchor) return false;
    root.updateMatrixWorld(true);
    anchor.getWorldPosition(target);
    return true;
  };

  const setFinish = (finishId = 'silver') => {
    const p = FINISH_PALETTES[finishId] || FINISH_PALETTES.silver;
    chassisMat.color.setHex(p.metal);
    chassisMat.roughness = p.roughness;
    frontBezelMat.color.setHex(p.metalBright);
    dialMat.color.setHex(p.metalBright);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return { root, setExplode, setActivePiece, getPieceWorldPosition, setFinish, dispose };
}

/**
 * Unified factory returning the procedural PBR 3D model for any NOVA product.
 * All 4 models expose the identical API:
 *   { root, setExplode, setActivePiece, getPieceWorldPosition, setFinish, dispose }
 */
export function createProductModel(productId) {
  if (productId === 'nova-buds') return createNovaBudsModel();
  if (productId === 'nova-sound') return createNovaSoundModel();
  if (productId === 'nova-dac') return createNovaDacModel();
  return createNovaProModel();
}

import * as THREE from 'three';

/**
 * Generates a procedural studio softbox reflection cubemap using PMREMGenerator.
 * Eliminates external HDR downloads while giving brushed anodized aluminum
 * crisp, realistic specular studio reflections.
 */
export function createStudioEnvironment(renderer, rimBoost = false) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x050608);

  const makePanel = (color, intensity, w, h, pos, lookAt = [0, 0, 0]) => {
    const geom = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
    return { geom, mat };
  };

  const intensityScale = rimBoost ? 1.35 : 1.05;
  const disposables = [
    // Overhead diffused studio softbox
    makePanel(0xf5f7ff, 2.7 * intensityScale, 12, 4.5, [0, 7.5, 2.5]),
    // Key highlight strip (upper-right front)
    makePanel(0xffffff, 3.3 * intensityScale, 5.5, 9, [7.5, 3.5, 6.5]),
    // Cool metallic silver rim strip (back-left)
    makePanel(0xd4ddf2, 2.9 * intensityScale, 4.5, 10, [-8, 2.5, -5.5]),
    // Secondary crisp rim edge (back-right)
    makePanel(0xe8ecf5, 2.2 * intensityScale, 3.5, 8, [6.5, 1.5, -7]),
    // Soft fill bounce so dark acoustic fabrics keep sculptural volume
    makePanel(0x3a4052, 1.15, 14, 14, [0, -7, 1.5]),
  ];

  const envRT = pmrem.fromScene(envScene, 0.04);

  disposables.forEach(({ geom, mat }) => {
    geom.dispose();
    mat.dispose();
  });
  pmrem.dispose();

  return envRT;
}

/**
 * Smoothstep helper for staged piece-by-piece disassembly.
 */
function smoothRange(value, min, max) {
  const t = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return t * t * (3 - 2 * t);
}

/**
 * Procedural radial/linear brushed aluminum bump & roughness map.
 */
function createBrushedMetalTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 1) {
    const tone = 112 + Math.floor(Math.sin(y * 1.9) * 14 + (Math.random() - 0.5) * 26);
    ctx.fillStyle = `rgb(${tone},${tone},${tone})`;
    ctx.fillRect(0, y, size, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 3);
  return texture;
}

/**
 * Procedural micro-perforated precision metal grille texture.
 */
function createPerforatedGrilleTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#7c7e85';
  ctx.fillRect(0, 0, size, size);

  const step = 16;
  for (let row = 0; row < size / step; row += 1) {
    for (let col = 0; col < size / step; col += 1) {
      const offsetX = row % 2 === 0 ? 0 : step / 2;
      const cx = (col * step + offsetX) % size;
      const cy = row * step + step / 2;

      ctx.beginPath();
      ctx.arc(cx, cy, 4.1, 0, Math.PI * 2);
      ctx.fillStyle = '#090a0d';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx - 0.7, cy - 0.7, 4.2, Math.PI * 0.9, Math.PI * 1.75);
      ctx.strokeStyle = 'rgba(235, 238, 245, 0.35)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 1.4);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Procedural woven breathable acoustic earpad fabric bump texture.
 */
function createAcousticFabricTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#707070';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 4) {
    for (let x = 0; x < size; x += 4) {
      const shade = (x + y) % 8 === 0 ? 150 : 92;
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(14, 14);
  return texture;
}

/**
 * Builds the procedural PBR 3D NOVA PRO headphone model.
 * Supports progressive piece-by-piece scroll disassembly (`setExplode(0..1)`)
 * and subtle emissive highlighting of the active engineering component (`setActivePiece(0..4 | -1)`).
 *
 * Piece indices (matching scroll disassembly order):
 *  0 = Carcasa de aluminio anodizado (outer shell + perforated grille)
 *  1 = Módulo DSP y matriz de micrófonos (inner chamber + DSP board)
 *  2 = Transductor dinámico de alta precisión (driver unit)
 *  3 = Bafle acústico ventilado (vented acoustic baffle)
 *  4 = Almohadilla viscoelástica (memory-foam ear cushion)
 */
export function createNovaProModel() {
  const root = new THREE.Group();
  root.name = 'NovaProHeadphones';

  const geometries = [];
  const materials = [];
  const textures = [];

  const trackGeom = (g) => {
    geometries.push(g);
    return g;
  };
  const trackMat = (m) => {
    materials.push(m);
    return m;
  };
  const trackTex = (t) => {
    textures.push(t);
    return t;
  };

  const brushedTex = trackTex(createBrushedMetalTexture());
  const grilleTex = trackTex(createPerforatedGrilleTexture());
  const fabricTex = trackTex(createAcousticFabricTexture());

  // ---------------------------------------------------------------------------
  // Shared PBR Materials
  // ---------------------------------------------------------------------------
  const aluminumMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd8dae0,
      metalness: 0.92,
      roughness: 0.23,
      bumpMap: brushedTex,
      bumpScale: 0.008,
      roughnessMap: brushedTex,
    })
  );

  const aluminumBrightMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xecedf2,
      metalness: 0.96,
      roughness: 0.14,
    })
  );

  const darkAnodizedMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x191a20,
      metalness: 0.65,
      roughness: 0.36,
    })
  );

  const headbandPolymerMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1c1d22,
      metalness: 0.14,
      roughness: 0.64,
      bumpMap: fabricTex,
      bumpScale: 0.003,
    })
  );

  const earpadFabricMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x17181d,
      metalness: 0.05,
      roughness: 0.85,
      bumpMap: fabricTex,
      bumpScale: 0.015,
    })
  );

  const grilleMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: grilleTex,
      bumpMap: grilleTex,
      bumpScale: 0.02,
      metalness: 0.72,
      roughness: 0.36,
    })
  );

  // Per-piece highlightable materials (cloned cleanly for right showcase earcup)
  const pieceMaterials = {
    0: [
      trackMat(aluminumMat.clone()),
      trackMat(aluminumBrightMat.clone()),
      trackMat(grilleMat.clone()),
    ],
    1: [
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x151923,
          metalness: 0.4,
          roughness: 0.38,
        })
      ),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xc2c7d4,
          metalness: 0.92,
          roughness: 0.2,
        })
      ),
      trackMat(darkAnodizedMat.clone()),
    ],
    2: [
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xd0d3dc,
          metalness: 0.9,
          roughness: 0.2,
        })
      ),
      trackMat(aluminumBrightMat.clone()),
    ],
    3: [
      trackMat(darkAnodizedMat.clone()),
      trackMat(aluminumMat.clone()),
    ],
    4: [trackMat(earpadFabricMat.clone())],
  };

  const ledMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xe8ecf7,
    })
  );

  const axisLineMat = trackMat(
    new THREE.LineDashedMaterial({
      color: 0xd2d6e0,
      transparent: true,
      opacity: 0,
      dashSize: 0.08,
      gapSize: 0.06,
    })
  );

  // ---------------------------------------------------------------------------
  // 1. HEADBAND ARCH (flush crown cushion + matte polymer + metallic spine)
  // ---------------------------------------------------------------------------
  const headbandGroup = new THREE.Group();
  root.add(headbandGroup);

  const archPoints = [];
  const archSamples = 25;
  for (let i = 0; i <= archSamples; i += 1) {
    const t = i / archSamples;
    const angle = Math.PI * (0.04 + t * 0.92);
    const x = Math.cos(angle) * 1.18;
    const y = Math.sin(angle) * 1.24 + 0.36;
    archPoints.push(new THREE.Vector3(x, y, 0));
  }
  const archCurve = new THREE.CatmullRomCurve3(archPoints);

  // Main sculpted dark polymer headband arch
  const bandGeom = trackGeom(new THREE.TubeGeometry(archCurve, 64, 0.115, 24, false));
  const bandMesh = new THREE.Mesh(bandGeom, headbandPolymerMat);
  bandMesh.scale.set(1, 1, 1.95);
  headbandGroup.add(bandMesh);

  // Flush inner comfort crown cushion (tucked seamlessly into the underside of the arch)
  const innerPoints = [];
  for (let i = 0; i <= 20; i += 1) {
    const t = i / 20;
    const angle = Math.PI * (0.14 + t * 0.72);
    innerPoints.push(new THREE.Vector3(Math.cos(angle) * 1.125, Math.sin(angle) * 1.185 + 0.36, 0));
  }
  const innerCurve = new THREE.CatmullRomCurve3(innerPoints);
  const innerPadGeom = trackGeom(new THREE.TubeGeometry(innerCurve, 44, 0.075, 16, false));
  const innerPadMesh = new THREE.Mesh(innerPadGeom, earpadFabricMat);
  innerPadMesh.scale.set(1, 0.85, 2.22);
  headbandGroup.add(innerPadMesh);

  // Flush brushed anodized silver outer structural spine
  const spinePoints = [];
  for (let i = 0; i <= 22; i += 1) {
    const t = i / 22;
    const angle = Math.PI * (0.07 + t * 0.86);
    spinePoints.push(new THREE.Vector3(Math.cos(angle) * 1.225, Math.sin(angle) * 1.285 + 0.36, 0));
  }
  const spineCurve = new THREE.CatmullRomCurve3(spinePoints);
  const spineGeom = trackGeom(new THREE.TubeGeometry(spineCurve, 56, 0.048, 16, false));
  const spineMesh = new THREE.Mesh(spineGeom, aluminumMat);
  spineMesh.scale.set(1, 0.72, 2.05);
  headbandGroup.add(spineMesh);

  // ---------------------------------------------------------------------------
  // 2. SYMMETRIC YOKES, MACHINED HINGES & 5-LAYER MODULAR EARCUP ASSEMBLIES
  // ---------------------------------------------------------------------------
  const explodableAssemblies = [];
  const pieceAnchors = [null, null, null, null, null];

  const createAnchor = (parent, x, y, z) => {
    const marker = new THREE.Object3D();
    marker.position.set(x, y, z);
    parent.add(marker);
    return marker;
  };

  const buildSideAssembly = (side) => {
    const isHeroShowcaseCup = side === 1;
    const sideGroup = new THREE.Group();
    root.add(sideGroup);

    // Anodized collar cap
    const collarGeom = trackGeom(new THREE.CylinderGeometry(0.115, 0.11, 0.14, 24));
    const collarMesh = new THREE.Mesh(collarGeom, aluminumMat);
    collarMesh.position.set(side * 1.16, 0.44, 0);
    collarMesh.rotation.z = side * 0.1;
    collarMesh.scale.set(0.82, 1, 1.55);
    sideGroup.add(collarMesh);

    // Telescoping brushed aluminum stem
    const stemGeom = trackGeom(new THREE.CylinderGeometry(0.062, 0.058, 0.46, 20));
    const stemMesh = new THREE.Mesh(stemGeom, aluminumBrightMat);
    stemMesh.position.set(side * 1.19, 0.17, 0);
    stemMesh.rotation.z = side * -0.06;
    stemMesh.scale.set(0.7, 1, 1.35);
    sideGroup.add(stemMesh);

    // Machined chamfered hinge block
    const hingeGeom = trackGeom(new THREE.BoxGeometry(0.14, 0.32, 0.24));
    const hingeMesh = new THREE.Mesh(hingeGeom, aluminumMat);
    hingeMesh.position.set(side * 1.21, -0.06, 0);
    hingeMesh.rotation.z = side * -0.08;
    sideGroup.add(hingeMesh);

    // Precision flush pivot fastener pin
    const pinOuterGeom = trackGeom(new THREE.CylinderGeometry(0.044, 0.044, 0.03, 24));
    const pinOuter = new THREE.Mesh(pinOuterGeom, aluminumBrightMat);
    pinOuter.rotation.z = Math.PI / 2;
    pinOuter.position.set(side * 1.28, 0.02, 0);
    sideGroup.add(pinOuter);

    const pinInnerGeom = trackGeom(new THREE.CylinderGeometry(0.026, 0.026, 0.034, 20));
    const pinInner = new THREE.Mesh(pinInnerGeom, darkAnodizedMat);
    pinInner.rotation.z = Math.PI / 2;
    pinInner.position.set(side * 1.282, 0.02, 0);
    sideGroup.add(pinInner);

    // Curved C-yoke arms embracing the earcup
    [-1, 1].forEach((zDir) => {
      const yokeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 1.21, -0.18, 0),
        new THREE.Vector3(side * 1.24, -0.34, zDir * 0.34),
        new THREE.Vector3(side * 1.18, -0.64, zDir * 0.56),
        new THREE.Vector3(side * 1.1, -0.82, zDir * 0.52),
      ]);
      const yokeGeom = trackGeom(new THREE.TubeGeometry(yokeCurve, 28, 0.036, 14, false));
      const yokeMesh = new THREE.Mesh(yokeGeom, aluminumMat);
      sideGroup.add(yokeMesh);
    });

    // Earcup pivot & ergonomic oval wrapper
    const cupPivot = new THREE.Group();
    cupPivot.position.set(side * 0.92, -0.78, 0);
    cupPivot.rotation.z = side * -0.15;
    cupPivot.rotation.y = side * -0.06;
    sideGroup.add(cupPivot);

    const cupOval = new THREE.Group();
    cupOval.scale.set(1, 1.12, 0.94);
    cupPivot.add(cupOval);

    // Precision CAD alignment axis line visible only while exploding
    if (isHeroShowcaseCup) {
      const axisGeom = trackGeom(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-0.95, 0, 0),
          new THREE.Vector3(2.35, 0, 0),
        ])
      );
      const axisLine = new THREE.Line(axisGeom, axisLineMat);
      axisLine.computeLineDistances();
      cupOval.add(axisLine);
    }

    // Resolve per-piece materials (right cup supports live active-piece highlight)
    const p0Alu = isHeroShowcaseCup ? pieceMaterials[0][0] : aluminumMat;
    const p0Bright = isHeroShowcaseCup ? pieceMaterials[0][1] : aluminumBrightMat;
    const p0Grille = isHeroShowcaseCup ? pieceMaterials[0][2] : grilleMat;
    const p1Pcb = isHeroShowcaseCup ? pieceMaterials[1][0] : darkAnodizedMat;
    const p1Chip = isHeroShowcaseCup ? pieceMaterials[1][1] : aluminumBrightMat;
    const p1Chamber = isHeroShowcaseCup ? pieceMaterials[1][2] : darkAnodizedMat;
    const p2Dome = isHeroShowcaseCup ? pieceMaterials[2][0] : aluminumMat;
    const p2Frame = isHeroShowcaseCup ? pieceMaterials[2][1] : aluminumBrightMat;
    const p3Baffle = isHeroShowcaseCup ? pieceMaterials[3][0] : darkAnodizedMat;
    const p3Ring = isHeroShowcaseCup ? pieceMaterials[3][1] : aluminumMat;
    const p4Pad = isHeroShowcaseCup ? pieceMaterials[4][0] : earpadFabricMat;

    // PIECE 4 (innermost): Plush contoured memory-foam ear cushion
    const cushionGroup = new THREE.Group();
    cupOval.add(cushionGroup);

    const padTorusGeom = trackGeom(new THREE.TorusGeometry(0.45, 0.165, 28, 56));
    const padMesh = new THREE.Mesh(padTorusGeom, p4Pad);
    padMesh.rotation.y = Math.PI / 2;
    padMesh.scale.set(1, 1, 1.15);
    padMesh.position.x = side * -0.18;
    cushionGroup.add(padMesh);

    const scrimGeom = trackGeom(new THREE.CylinderGeometry(0.42, 0.42, 0.02, 36));
    const scrimMesh = new THREE.Mesh(scrimGeom, p4Pad);
    scrimMesh.rotation.z = Math.PI / 2;
    scrimMesh.position.x = side * -0.08;
    cushionGroup.add(scrimMesh);

    // PIECE 3: Ventilated acoustic baffle plate
    const baffleGroup = new THREE.Group();
    cupOval.add(baffleGroup);

    const baffleGeom = trackGeom(new THREE.CylinderGeometry(0.54, 0.54, 0.04, 42));
    const baffleMesh = new THREE.Mesh(baffleGeom, p3Baffle);
    baffleMesh.rotation.z = Math.PI / 2;
    baffleMesh.position.x = side * -0.01;
    baffleGroup.add(baffleMesh);

    const baffleRingGeom = trackGeom(new THREE.TorusGeometry(0.44, 0.018, 12, 42));
    const baffleRing = new THREE.Mesh(baffleRingGeom, p3Ring);
    baffleRing.rotation.y = Math.PI / 2;
    baffleRing.position.x = side * -0.032;
    baffleGroup.add(baffleRing);

    // Radial acoustic vent apertures around baffle
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      const ventGeom = trackGeom(new THREE.CylinderGeometry(0.036, 0.036, 0.048, 12));
      const vent = new THREE.Mesh(ventGeom, p3Ring);
      vent.rotation.z = Math.PI / 2;
      vent.position.set(side * -0.01, Math.cos(a) * 0.34, Math.sin(a) * 0.34);
      baffleGroup.add(vent);
    }

    // PIECE 2: Dynamic 45 mm transducer driver unit
    const driverGroup = new THREE.Group();
    cupOval.add(driverGroup);

    const driverFrameGeom = trackGeom(new THREE.CylinderGeometry(0.3, 0.25, 0.09, 36));
    const driverFrame = new THREE.Mesh(driverFrameGeom, p2Frame);
    driverFrame.rotation.z = Math.PI / 2;
    driverFrame.position.x = side * 0.05;
    driverGroup.add(driverFrame);

    const driverCoilGeom = trackGeom(new THREE.TorusGeometry(0.24, 0.022, 12, 36));
    const driverCoil = new THREE.Mesh(driverCoilGeom, p2Dome);
    driverCoil.rotation.y = Math.PI / 2;
    driverCoil.position.x = side * 0.095;
    driverGroup.add(driverCoil);

    const driverDomeGeom = trackGeom(
      new THREE.SphereGeometry(0.21, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.44)
    );
    const driverDome = new THREE.Mesh(driverDomeGeom, p2Dome);
    driverDome.rotation.z = side * (Math.PI / 2);
    driverDome.position.x = side * 0.02;
    driverGroup.add(driverDome);

    // PIECE 1: Inner acoustic chamber + ANC DSP processor PCB
    const chassisGroup = new THREE.Group();
    cupOval.add(chassisGroup);

    const chamberGeom = trackGeom(new THREE.CylinderGeometry(0.56, 0.53, 0.14, 48));
    const chamberMesh = new THREE.Mesh(chamberGeom, p1Chamber);
    chamberMesh.rotation.z = Math.PI / 2;
    chamberMesh.position.x = side * 0.11;
    chassisGroup.add(chamberMesh);

    const pcbGeom = trackGeom(new THREE.BoxGeometry(0.036, 0.5, 0.38));
    const pcbMesh = new THREE.Mesh(pcbGeom, p1Pcb);
    pcbMesh.position.x = side * 0.19;
    chassisGroup.add(pcbMesh);

    const dspChipGeom = trackGeom(new THREE.BoxGeometry(0.048, 0.18, 0.18));
    const dspChipMesh = new THREE.Mesh(dspChipGeom, p1Chip);
    dspChipMesh.position.x = side * 0.21;
    chassisGroup.add(dspChipMesh);

    // Micro acoustic sensor modules on the DSP board
    [-0.14, 0.14].forEach((yOff) => {
      const micGeom = trackGeom(new THREE.BoxGeometry(0.042, 0.05, 0.08));
      const micMesh = new THREE.Mesh(micGeom, p1Chip);
      micMesh.position.set(side * 0.21, yOff, 0.08);
      chassisGroup.add(micMesh);
    });

    // PIECE 0 (outermost): CNC anodized aluminum shell + micro-perforated grille + faceplate
    const shellGroup = new THREE.Group();
    cupOval.add(shellGroup);

    const grilleBandGeom = trackGeom(new THREE.CylinderGeometry(0.585, 0.59, 0.17, 56, 1, true));
    const grilleBand = new THREE.Mesh(grilleBandGeom, p0Grille);
    grilleBand.rotation.z = Math.PI / 2;
    grilleBand.position.x = side * 0.11;
    shellGroup.add(grilleBand);

    const outerCupGeom = trackGeom(new THREE.CylinderGeometry(0.54, 0.595, 0.22, 56));
    const outerCup = new THREE.Mesh(outerCupGeom, p0Alu);
    outerCup.rotation.z = side * (-Math.PI / 2);
    outerCup.position.x = side * 0.27;
    shellGroup.add(outerCup);

    const grooveGeom = trackGeom(new THREE.TorusGeometry(0.455, 0.024, 16, 56));
    const grooveMesh = new THREE.Mesh(grooveGeom, darkAnodizedMat);
    grooveMesh.rotation.y = Math.PI / 2;
    grooveMesh.position.x = side * 0.382;
    shellGroup.add(grooveMesh);

    const plateGeom = trackGeom(new THREE.CylinderGeometry(0.43, 0.445, 0.032, 56));
    const plateMesh = new THREE.Mesh(plateGeom, p0Bright);
    plateMesh.rotation.z = side * (-Math.PI / 2);
    plateMesh.position.x = side * 0.392;
    shellGroup.add(plateMesh);

    const emblemRingGeom = trackGeom(new THREE.TorusGeometry(0.095, 0.008, 12, 36));
    const emblemRing = new THREE.Mesh(emblemRingGeom, darkAnodizedMat);
    emblemRing.rotation.y = Math.PI / 2;
    emblemRing.position.x = side * 0.41;
    shellGroup.add(emblemRing);

    const emblemDotGeom = trackGeom(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 18));
    const emblemDot = new THREE.Mesh(emblemDotGeom, darkAnodizedMat);
    emblemDot.rotation.z = Math.PI / 2;
    emblemDot.position.x = side * 0.408;
    shellGroup.add(emblemDot);

    if (isHeroShowcaseCup) {
      const portGeom = trackGeom(new THREE.BoxGeometry(0.055, 0.04, 0.13));
      const portMesh = new THREE.Mesh(portGeom, darkAnodizedMat);
      portMesh.position.set(0.24, -0.57, 0.04);
      shellGroup.add(portMesh);

      const ledGeom = trackGeom(new THREE.SphereGeometry(0.014, 12, 12));
      const ledMesh = new THREE.Mesh(ledGeom, ledMat);
      ledMesh.position.set(0.28, -0.55, 0.16);
      shellGroup.add(ledMesh);
    }

    if (isHeroShowcaseCup) {
      // Attach exact 3D surface anchor markers for live 3D-to-2D callout leader lines
      pieceAnchors[0] = createAnchor(shellGroup, 0.34, 0.16, 0.24);
      pieceAnchors[1] = createAnchor(chassisGroup, 0.2, 0.14, 0.2);
      pieceAnchors[2] = createAnchor(driverGroup, 0.06, 0.1, 0.18);
      pieceAnchors[3] = createAnchor(baffleGroup, -0.01, 0.14, 0.22);
      pieceAnchors[4] = createAnchor(cushionGroup, -0.18, 0.18, 0.26);
    }

    explodableAssemblies.push({
      side,
      cushionGroup,
      baffleGroup,
      driverGroup,
      chassisGroup,
      shellGroup,
    });
  };

  buildSideAssembly(-1);
  buildSideAssembly(1);

  root.position.y = -0.05;

  /**
   * Sequentially detaches each of the 5 modular acoustic layers along the cup axis
   * as scroll progress advances from 0 (assembled) to 1 (fully disassembled).
   */
  const setExplode = (progress) => {
    const p = Math.max(0, Math.min(1, progress));

    // Staged per-piece separation progress (piece 0 detaches first -> piece 4 last)
    const pShell = smoothRange(p, 0.04, 0.28);
    const pChassis = smoothRange(p, 0.2, 0.46);
    const pDriver = smoothRange(p, 0.38, 0.64);
    const pBaffle = smoothRange(p, 0.56, 0.8);
    const pCushion = smoothRange(p, 0.72, 0.96);

    // Fade in subtle CAD axis guide line as disassembly opens
    axisLineMat.opacity = smoothRange(p, 0.06, 0.24) * 0.32;

    explodableAssemblies.forEach(
      ({ side, cushionGroup, baffleGroup, driverGroup, chassisGroup, shellGroup }) => {
        if (side === 1) {
          // Showcase right earcup: wide sequential separation so every piece is clearly readable
          shellGroup.position.x = pShell * 1.48;
          chassisGroup.position.x = pChassis * 0.96;
          driverGroup.position.x = pDriver * 0.52;
          baffleGroup.position.x = pBaffle * 0.08;
          cushionGroup.position.x = -pCushion * 0.44;
        } else {
          // Left earcup stays gently anchored with subtle sympathetic breathing
          const subtle = smoothRange(p, 0.1, 0.9) * 0.22;
          shellGroup.position.x = -subtle * 0.45;
          chassisGroup.position.x = -subtle * 0.22;
          driverGroup.position.x = 0;
          baffleGroup.position.x = 0;
          cushionGroup.position.x = subtle * 0.22;
        }
      }
    );
  };

  /**
   * Applies a restrained cool-silver studio emissive highlight to the active piece
   * being described by the scroll storytelling inspector (index 0..4, or -1 for none).
   */
  const highlightColor = new THREE.Color(0x9fb2d8);
  const neutralColor = new THREE.Color(0x000000);

  const setActivePiece = (activeIndex) => {
    Object.entries(pieceMaterials).forEach(([key, mats]) => {
      const idx = Number(key);
      const isHighlighted = idx === activeIndex;
      mats.forEach((mat) => {
        if ('emissive' in mat) {
          mat.emissive.copy(isHighlighted ? highlightColor : neutralColor);
          mat.emissiveIntensity = isHighlighted ? 0.24 : 0;
        }
      });
    });
  };

  /**
   * Writes the live world-space position of piece index (0..4) into `target`.
   * Returns true if a valid anchor exists.
   */
  const getPieceWorldPosition = (pieceIndex, target) => {
    const anchor = pieceAnchors[pieceIndex];
    if (!anchor) return false;
    root.updateMatrixWorld(true);
    anchor.getWorldPosition(target);
    return true;
  };

  /**
   * Switches the metallic exterior finish in real time ('silver' | 'graphite').
   */
  const FINISH_PALETTES = {
    silver: {
      aluminum: 0xd8dae0,
      aluminumBright: 0xecedf2,
      roughness: 0.23,
    },
    graphite: {
      aluminum: 0x3b3f48,
      aluminumBright: 0x5c6270,
      roughness: 0.28,
    },
  };

  const setFinish = (finishId = 'silver') => {
    const palette = FINISH_PALETTES[finishId] || FINISH_PALETTES.silver;
    aluminumMat.color.setHex(palette.aluminum);
    aluminumMat.roughness = palette.roughness;
    aluminumBrightMat.color.setHex(palette.aluminumBright);

    // Sync showcase right earcup cloned aluminum materials too
    pieceMaterials[0][0].color.setHex(palette.aluminum);
    pieceMaterials[0][0].roughness = palette.roughness;
    pieceMaterials[0][1].color.setHex(palette.aluminumBright);
    pieceMaterials[3][1].color.setHex(palette.aluminum);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return { root, setExplode, setActivePiece, getPieceWorldPosition, setFinish, dispose };
}

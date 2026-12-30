import * as THREE from 'three';

export interface HeroMaterialSet {
  gold: THREE.MeshPhysicalMaterial;
  goldDeep: THREE.MeshPhysicalMaterial;
  royalBlueGlass: THREE.MeshPhysicalMaterial;
  royalBlueLacquer: THREE.MeshPhysicalMaterial;
  royalBlueCore: THREE.MeshPhysicalMaterial;
  royalBlueInner: THREE.MeshPhysicalMaterial;
  pearlWhite: THREE.MeshPhysicalMaterial;
  dispose: () => void;
}

export function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createRoundedRectShape(
  width: number,
  height: number,
  radius: number
): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#969696';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < canvas.height; y++) {
      const shade = 126 + Math.round(Math.sin(y * 1.8) * 18 + ((y * 37) % 21) - 10);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, canvas.width, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

export function createHeroMaterials(isSoftwareGl: boolean): HeroMaterialSet {
  const brushedRoughness = createBrushedMetalTexture();

  // Official IIA Gold (#F3B428)
  const gold = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#F3B428'),
    metalness: 0.96,
    roughness: 0.16,
    roughnessMap: brushedRoughness,
    clearcoat: 0.45,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.5,
  });

  // Official IIA Deep Gold (#C97D03)
  const goldDeep = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#C97D03'),
    metalness: 0.92,
    roughness: 0.28,
    clearcoat: 0.25,
    envMapIntensity: 1.25,
  });

  // Emerald crystal glass (#0B8E36)
  const royalBlueGlass = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0B8E36'),
    metalness: 0.22,
    roughness: 0.1,
    transmission: isSoftwareGl ? 0 : 0.48,
    transparent: true,
    opacity: isSoftwareGl ? 0.92 : 0.96,
    ior: 1.56,
    thickness: 1.1,
    attenuationColor: new THREE.Color('#045E21'),
    attenuationDistance: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    emissive: new THREE.Color('#022910'),
    emissiveIntensity: 0.18,
    envMapIntensity: 1.45,
    side: THREE.DoubleSide,
  });

  // Deep emerald & obsidian lacquer (#045E21)
  const royalBlueLacquer = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#045E21'),
    metalness: 0.32,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.4,
  });

  const royalBlueCore = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#060C09'),
    metalness: 0.45,
    roughness: 0.26,
    clearcoat: 0.7,
    envMapIntensity: 1.05,
  });

  const royalBlueInner = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#086E2A'),
    metalness: 0.28,
    roughness: 0.18,
    clearcoat: 0.85,
    transparent: true,
    opacity: isSoftwareGl ? 0.94 : 0.95,
    emissive: new THREE.Color('#033012'),
    emissiveIntensity: 0.16,
    envMapIntensity: 1.25,
  });

  const pearlWhite = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#F8FAFF'),
    metalness: 0.05,
    roughness: 0.18,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08,
  });

  const allMats: THREE.Material[] = [
    gold,
    goldDeep,
    royalBlueGlass,
    royalBlueLacquer,
    royalBlueCore,
    royalBlueInner,
    pearlWhite,
  ];

  return {
    gold,
    goldDeep,
    royalBlueGlass,
    royalBlueLacquer,
    royalBlueCore,
    royalBlueInner,
    pearlWhite,
    dispose: () => {
      brushedRoughness.dispose();
      allMats.forEach((m) => m.dispose());
    },
  };
}

/**
 * Custom faceted 3D 5-pointed star BufferGeometry with razor crisp diamond ridges
 * matching the signature crowning star of the IBIOLA-INTER AWARDS trophy logo.
 */
function createFacetedStarGeometry(
  outerRadius: number,
  innerRadius: number,
  depth: number
): THREE.BufferGeometry {
  const points = 5;
  const positions: number[] = [];

  const tipFront = new THREE.Vector3(0, 0, depth);
  const tipBack = new THREE.Vector3(0, 0, -depth);
  const ring: THREE.Vector3[] = [];

  for (let i = 0; i < points * 2; i++) {
    const angle = Math.PI / 2 + (i * Math.PI) / points;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    ring.push(new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, 0));
  }

  for (let i = 0; i < ring.length; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % ring.length];

    // Front bevel triangle
    positions.push(tipFront.x, tipFront.y, tipFront.z, a.x, a.y, a.z, b.x, b.y, b.z);
    // Back bevel triangle (reversed winding)
    positions.push(tipBack.x, tipBack.y, tipBack.z, b.x, b.y, b.z, a.x, a.y, a.z);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * 1) Prestigious Gala Trophy Cup (10 distinct composite parts)
 * Royal blue marble base & crystal chalice paired with brushed gold trim, handles, and crowning star.
 */
export function buildTrophyGroup(mats: HeroMaterialSet): THREE.Group {
  const group = new THREE.Group();
  group.name = 'iia-trophy';

  // Stepped square/octagonal lower royal-blue plinth
  const plinthBottom = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.74, 0.22, 32),
    mats.royalBlueLacquer
  );
  plinthBottom.position.y = -1.16;
  group.add(plinthBottom);

  // Gleaming gold plinth trim collar
  const plinthRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.65, 0.08, 32),
    mats.gold
  );
  plinthRing.position.y = -1.01;
  group.add(plinthRing);

  // Upper tiered plinth dome
  const plinthTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.56, 0.16, 32),
    mats.royalBlueLacquer
  );
  plinthTop.position.y = -0.89;
  group.add(plinthTop);

  // Fluted brushed-gold stem via LatheGeometry
  const stemProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -0.82),
    new THREE.Vector2(0.32, -0.82),
    new THREE.Vector2(0.20, -0.68),
    new THREE.Vector2(0.11, -0.45),
    new THREE.Vector2(0.22, -0.24),
    new THREE.Vector2(0.13, -0.06),
    new THREE.Vector2(0.28, 0.08),
    new THREE.Vector2(0.0, 0.08),
  ];
  const stem = new THREE.Mesh(new THREE.LatheGeometry(stemProfile, 36), mats.gold);
  group.add(stem);

  // Royal blue crystal trophy chalice bowl (hollow outer + inner profile)
  const cupProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.04),
    new THREE.Vector2(0.26, 0.06),
    new THREE.Vector2(0.52, 0.24),
    new THREE.Vector2(0.68, 0.58),
    new THREE.Vector2(0.75, 0.94),
    new THREE.Vector2(0.78, 1.08),
    new THREE.Vector2(0.68, 1.08),
    new THREE.Vector2(0.62, 0.72),
    new THREE.Vector2(0.42, 0.34),
    new THREE.Vector2(0.0, 0.20),
  ];
  const cup = new THREE.Mesh(new THREE.LatheGeometry(cupProfile, 44), mats.royalBlueGlass);
  group.add(cup);

  // Upper gold lip torus ring
  const lipRing = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.065, 18, 48), mats.gold);
  lipRing.rotation.x = Math.PI / 2;
  lipRing.position.y = 1.07;
  group.add(lipRing);

  // Mid gold decorative waist belt around the chalice
  const beltRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.042, 16, 44), mats.gold);
  beltRing.rotation.x = Math.PI / 2;
  beltRing.position.y = 0.44;
  group.add(beltRing);

  // Twin symmetrical sweeping brushed-gold handles via TubeGeometry
  const rightHandleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.66, 0.94, 0),
    new THREE.Vector3(1.06, 0.96, 0),
    new THREE.Vector3(1.08, 0.48, 0),
    new THREE.Vector3(0.55, 0.24, 0),
  ]);
  const rightHandle = new THREE.Mesh(
    new THREE.TubeGeometry(rightHandleCurve, 28, 0.058, 14, false),
    mats.gold
  );
  group.add(rightHandle);

  const leftHandleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.66, 0.94, 0),
    new THREE.Vector3(-1.06, 0.96, 0),
    new THREE.Vector3(-1.08, 0.48, 0),
    new THREE.Vector3(-0.55, 0.24, 0),
  ]);
  const leftHandle = new THREE.Mesh(
    new THREE.TubeGeometry(leftHandleCurve, 28, 0.058, 14, false),
    mats.gold
  );
  group.add(leftHandle);

  // Crowning sculpted 5-point faceted gold star floating flush above the chalice mouth
  const starGeo = createFacetedStarGeometry(0.46, 0.19, 0.16);
  const star = new THREE.Mesh(starGeo, mats.gold);
  star.position.y = 1.48;
  group.add(star);

  // Subtle gold inner core sphere rising inside cup base
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 20), mats.gold);
  orb.position.y = 0.56;
  group.add(orb);

  return group;
}

/**
 * 2) Top-Right Faceted Gold Star inside Royal Blue Halo Ring (4 distinct parts)
 */
export function buildStarHaloGroup(mats: HeroMaterialSet): THREE.Group {
  const group = new THREE.Group();
  group.name = 'iia-star-halo';

  const star = new THREE.Mesh(createFacetedStarGeometry(0.84, 0.34, 0.26), mats.gold);
  group.add(star);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.06, 0.085, 22, 56),
    mats.royalBlueLacquer
  );
  outerRing.rotation.set(0.32, -0.22, 0.12);
  group.add(outerRing);

  const innerGoldRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.028, 14, 52),
    mats.goldDeep
  );
  innerGoldRing.rotation.set(-0.24, 0.35, -0.15);
  group.add(innerGoldRing);

  const accentOrb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 16), mats.gold);
  accentOrb.position.set(0.86, 0.62, 0.16);
  group.add(accentOrb);

  return group;
}

/**
 * 3) Middle-Right Royal Blue Crystal Award Plaque (8 distinct composite parts)
 * Echoes the IIA logo swoosh ribbon, 3 ascending excellence podium bars, and gold crown star.
 */
export function buildAwardPlaqueGroup(mats: HeroMaterialSet): THREE.Group {
  const group = new THREE.Group();
  group.name = 'iia-award-plaque';

  // Thick beveled royal-blue crystal outer slab frame
  const outerShape = createRoundedRectShape(2.12, 2.0, 0.40);
  const innerHole = createRoundedRectShape(1.76, 1.64, 0.26);
  outerShape.holes.push(innerHole);

  const frameGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.075,
    bevelSize: 0.055,
    bevelSegments: 5,
  });
  frameGeo.translate(0, 0, -0.13);
  const frame = new THREE.Mesh(frameGeo, mats.royalBlueGlass);
  group.add(frame);

  // Recessed deep navy inner backplate
  const plateShape = createRoundedRectShape(1.84, 1.72, 0.28);
  const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  plateGeo.translate(0, 0, -0.12);
  const plate = new THREE.Mesh(plateGeo, mats.royalBlueInner);
  group.add(plate);

  // Darkest navy contrast core backing
  const coreShape = createRoundedRectShape(1.72, 1.58, 0.24);
  const coreGeo = new THREE.ExtrudeGeometry(coreShape, { depth: 0.04, bevelEnabled: false });
  coreGeo.translate(0, 0, -0.16);
  const core = new THREE.Mesh(coreGeo, mats.royalBlueCore);
  group.add(core);

  // 3 ascending brushed-gold & pearl excellence podium pillars
  const barSpecs = [
    { x: -0.50, h: 0.56, mat: mats.goldDeep },
    { x: 0.0, h: 0.92, mat: mats.gold },
    { x: 0.50, h: 0.72, mat: mats.pearlWhite },
  ];
  barSpecs.forEach(({ x, h, mat }) => {
    const barShape = createRoundedRectShape(0.32, h, 0.07);
    const barGeo = new THREE.ExtrudeGeometry(barShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.022,
      bevelSegments: 3,
    });
    barGeo.translate(0, 0, -0.08);
    const bar = new THREE.Mesh(barGeo, mat);
    bar.position.set(x, -0.58 + h / 2, 0.07);
    group.add(bar);
  });

  // Sweeping gold triumph swoosh echoing the IIA logo arc
  const swooshCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.78, -0.46, 0.22),
    new THREE.Vector3(-0.18, -0.16, 0.28),
    new THREE.Vector3(0.36, 0.22, 0.27),
    new THREE.Vector3(0.76, 0.14, 0.22),
  ]);
  const swoosh = new THREE.Mesh(
    new THREE.TubeGeometry(swooshCurve, 34, 0.068, 16, false),
    mats.gold
  );
  group.add(swoosh);

  // Sculpted mini gold crown star centered above tallest podium bar
  const crownStar = new THREE.Mesh(createFacetedStarGeometry(0.28, 0.11, 0.095), mats.gold);
  crownStar.position.set(0.0, 0.60, 0.18);
  group.add(crownStar);

  return group;
}

/**
 * 4) Inline Headline Emblem ("Awards [3D Star Emblem] 2027")
 * Echoes the official "— ★ —" divider motif in sculpted brushed gold.
 */
export function buildCrownStarEmblemGroup(mats: HeroMaterialSet): THREE.Group {
  const group = new THREE.Group();
  group.name = 'iia-crown-emblem';

  const star = new THREE.Mesh(createFacetedStarGeometry(0.62, 0.25, 0.24), mats.gold);
  group.add(star);

  const barGeo = new THREE.BoxGeometry(1.05, 0.14, 0.14);
  const leftBar = new THREE.Mesh(barGeo, mats.goldDeep);
  leftBar.position.set(-1.18, 0, 0);
  group.add(leftBar);

  const rightBar = new THREE.Mesh(barGeo, mats.goldDeep);
  rightBar.position.set(1.18, 0, 0);
  group.add(rightBar);

  const capGeo = new THREE.SphereGeometry(0.095, 16, 12);
  const leftCap = new THREE.Mesh(capGeo, mats.gold);
  leftCap.position.set(-0.66, 0, 0.02);
  group.add(leftCap);

  const rightCap = new THREE.Mesh(capGeo, mats.gold);
  rightCap.position.set(0.66, 0, 0.02);
  group.add(rightCap);

  return group;
}

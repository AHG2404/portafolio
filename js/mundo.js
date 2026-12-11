/* =========================================================
   Portafolio 3D · Personaje en una red neón (tema ciberseguridad)
   Three.js + bloom · Movimiento y colisiones propios.
   Si existe assets/models/personaje.glb (exportado desde Blender)
   se usa ese personaje con sus animaciones Idle / Walk / Run.
   Se carga como script clásico con import() dinámico para que
   funcione tanto en un servidor (GitHub Pages) como al abrir
   el archivo con doble clic (file://).
   ========================================================= */
(async () => {
const THREE = await import("three");
const [{ GLTFLoader }, { EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }] = await Promise.all([
  import("three/addons/loaders/GLTFLoader.js"),
  import("three/addons/postprocessing/EffectComposer.js"),
  import("three/addons/postprocessing/RenderPass.js"),
  import("three/addons/postprocessing/UnrealBloomPass.js"),
  import("three/addons/postprocessing/OutputPass.js"),
]);

/* ---------------------------------------------------------
   1. TUS DATOS  (edita aquí; es lo que se muestra en el mundo)
   --------------------------------------------------------- */
const TODO = (t) => `<mark class="todo">[${t}]</mark>`; // dato pendiente de completar

const DATA = {
  nombre: "AZAI HERNÁNDEZ",
  rol: "web · IoT · robótica · 3D · ciberseguridad",
  propuesta: "Estudiante de 9.º semestre de Ingeniería en Sistemas Computacionales (ITESI). Desarrollo sistemas web e IoT, como Tamachih, mi tesis de monitoreo de suelo con ESP32, PHP y MySQL. También modelo en Blender y me apasiona la ciberseguridad.",
  cv: "docs/CV.pdf",
  correo: "hernandezazai847@gmail.com",
  github: "https://github.com/AHG2404",
  linkedin: "https://www.linkedin.com/in/tu-usuario",
  proyectos: [
    {
      titulo: "Tamachih: monitoreo de suelo con IoT",
      etiqueta: "Tesis profesional · 2025",
      img: "assets/img/tamachih-panel.jpg",
      problema: "Sin datos del suelo, los agricultores fertilizan y riegan a ciegas. Diseñé un dispositivo con ESP32 que mide 7 parámetros del suelo (humedad, temperatura, conductividad, pH, N, P y K) y una plataforma web que los muestra en tablas, gráficas y mapa.",
      stack: ["ESP32", "RS485", "Python", "PHP", "MySQL", "OpenStreetMap"],
      codigo: "",
      demo: "",
      arquitectura: [
        "Campo: sensor de suelo RS485 + GPS conectados a un ESP32 con baterías Li-ion y carcasa impresa en 3D.",
        "Servidor: API en PHP que valida cada lectura y la guarda en MySQL.",
        "Web: panel, lecturas con estadísticas, gráficas, mapa y exportación CSV; app móvil por Bluetooth.",
      ],
      seguridad: [
        "Contraseñas con password_hash y claves de dispositivo en SHA-256.",
        "Consultas preparadas contra inyección SQL.",
        "Control de acceso por roles y validación de rangos en la API.",
      ],
      galeria: [
        ["assets/img/tamachih-arquitectura.jpg", "Arquitectura"],
        ["assets/img/tamachih-prototipo.jpg", "Prototipo"],
        ["assets/img/tamachih-app.jpg", "App móvil"],
      ],
      metricas: [["7", "parámetros"], ["<20 s", "4 lecturas"], ["17", "casos de prueba"]],
    },
    {
      titulo: "Robot de competencia · InnovaTec",
      img: "assets/img/proyecto-robot.svg",
      problema: "Integrante del equipo de robótica en dos ediciones de InnovaTec. Llegamos a la etapa regional representando al plantel y presentamos el robot ante jueces.",
      stack: ["Robótica", "Trabajo en equipo"],
      codigo: "",
      demo: "",
      retos: [TODO("Completar: tu parte específica (programación, armado, pruebas) y la plataforma del robot")],
    },
    {
      titulo: "Portafolio 3D interactivo",
      img: "assets/img/proyecto-portafolio.svg",
      problema: "Este mismo mundo: un personaje que camina por una red neón con temática de ciberseguridad, donde cada nodo muestra una sección del portafolio.",
      stack: ["HTML5", "CSS3", "JavaScript", "Three.js", "Blender"],
      codigo: "https://github.com/AHG2404/portafolio",
      demo: "",
      arquitectura: [
        "Versión clásica: HTML semántico, CSS mobile-first y JavaScript vanilla.",
        "Mundo 3D en Three.js con shader de cuadrícula propio y post-procesado bloom.",
        "Personaje con ciclo de caminar/correr procedural, reemplazable por un modelo animado en Blender (.glb).",
      ],
      retos: [
        "Animar caminar y correr solo con código (rotación de articulaciones).",
        "Empujar bloques de datos que chocan entre sí sin motor de física.",
      ],
      metricas: [["2", "versiones"], ["4", "nodos"], ["0", "frameworks de física"]],
    },
    {
      titulo: "Modelado y animación 3D · Blender",
      img: "assets/img/proyecto-blender.svg",
      problema: `Modelos 3D creados en Blender: modelado, materiales y animación. ${TODO("Completar: qué modelos hiciste y para qué")}`,
      stack: ["Blender", "Modelado 3D", "Animación"],
      codigo: "",
      demo: "",
    },
  ],
  habilidades: {
    "Programación": ["Python", "PHP", "JavaScript", "SQL"],
    "Desarrollo Web": ["HTML5", "CSS3", "PHP", "APIs REST", "Three.js"],
    "IoT / Hardware": ["ESP32", "RS485 / UART", "Sensores de suelo", "GPS", "Robótica competitiva"],
    "Bases de datos y seguridad": ["MySQL", "Consultas preparadas", "Hash de contraseñas", "Control de acceso por roles"],
    "Herramientas": ["Git", "GitHub", "Blender", "Impresión 3D", TODO("Editor, otras")],
    "3D e intereses": ["Modelado 3D", "Animación", "Ciberseguridad"],
    "Habilidades blandas": ["Disciplina", "Trabajo en equipo", "Pensamiento estratégico"],
    "Idiomas": ["Español (nativo)", TODO("Inglés / japonés: nivel")],
  },
  trayectoria: [
    [`${TODO("Ingreso")} — Actualidad`, "Ingeniería en Sistemas Computacionales", "Instituto Tecnológico Superior de Irapuato (ITESI) · 9.º semestre."],
    ["2025", "Tesis profesional · Tamachih", "“Sistema de monitoreo y análisis de parámetros del suelo para la optimización de la gestión agrícola”."],
    [TODO("Años"), "InnovaTec · Robótica", "Dos ediciones; etapa regional representando al plantel."],
    [TODO("Años"), "Bachillerato Bivalente Militarizado Batallón Primer Ligero", `Disciplina y trabajo en equipo. Premio de robótica ${TODO("concurso y año")}.`],
    [TODO("Año"), "2.º lugar en ajedrez · Sub-18", TODO("Nombre del torneo")],
  ],
};

/* Personaje de Blender (opcional). Exporta como glTF Binario (.glb)
   con acciones llamadas "Idle", "Walk" y "Run". */
const MODEL_URL = "assets/models/personaje.glb";

/* ---------------------------------------------------------
   2. PALETA Y NODOS (estaciones)
   --------------------------------------------------------- */
const CYAN = 0x29f0ff, MAGENTA = 0xff2bd6, AMBER = 0xffb02e, LIME = 0x7dff8a;
const hex = (c) => "#" + c.toString(16).padStart(6, "0");

const PROJECT_X = [-47, -36, -25, -14];
const STATIONS = [
  ...PROJECT_X.map((x, i) => ({ id: "p" + i, group: "proyectos", type: "terminal", label: "PROYECTO_0" + (i + 1), color: CYAN, x, z: -34 })),
  { id: "habilidades", group: "habilidades", type: "core", label: "HABILIDADES", color: MAGENTA, x: 32, z: -30 },
  { id: "trayectoria", group: "trayectoria", type: "stack", label: "TRAYECTORIA", color: AMBER, x: 32, z: 28 },
  { id: "contacto", group: "contacto", type: "lock", label: "CONTACTO", color: LIME, x: -32, z: 28 },
];
const STATION_RADIUS = 5;
const LIMIT = 64;

/* ---------------------------------------------------------
   3. RENDERER, ESCENA, CÁMARA, LUCES Y BLOOM
   --------------------------------------------------------- */
const canvas = document.getElementById("scene");
const isMobile = matchMedia("(hover: none)").matches || innerWidth < 700;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

const scene = new THREE.Scene();
const BG = 0x02040a;
scene.background = new THREE.Color(BG);
scene.fog = new THREE.FogExp2(BG, 0.011);

const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 400);

scene.add(new THREE.HemisphereLight(0x6a8cff, 0x000000, 0.6));
const key = new THREE.DirectionalLight(0xb8f6ff, 0.8);
key.position.set(10, 20, 10);
scene.add(key);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.6, 0.4, 0.32);
composer.addPass(bloom);
composer.addPass(new OutputPass());

/* ---------------------------------------------------------
   4. UTILIDADES (texturas de canvas, etiquetas, contornos)
   --------------------------------------------------------- */
function canvasTexture(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

function makeLabel(text, color) {
  const tex = canvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = "rgba(2,6,12,.85)";
    ctx.beginPath(); ctx.roundRect(8, 8, w - 16, h - 16, 12); ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
    ctx.font = "700 50px 'JetBrains Mono', monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.shadowColor = color; ctx.shadowBlur = 18; ctx.fillStyle = color;
    ctx.fillText(text, w / 2, h / 2 + 3);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, fog: false }));
  s.scale.set(8, 2, 1);
  return s;
}

function groundDecal(w, h, draw, pw, ph) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(pw, ph),
    new THREE.MeshBasicMaterial({ map: canvasTexture(w, h, draw), transparent: true, depthWrite: false })
  );
  m.rotation.x = -Math.PI / 2;
  return m;
}

const lineMats = {};
const lineMat = (c) => (lineMats[c] ??= new THREE.LineBasicMaterial({ color: c }));
const darkMat = new THREE.MeshStandardMaterial({ color: 0x05080d, roughness: 0.35, metalness: 0.7 });

/** Malla oscura con aristas de neón (el "look" de todo el mundo). */
function neonBox(w, h, d, color, mat = darkMat) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), lineMat(color)));
  return mesh;
}

/* ---------------------------------------------------------
   5. SUELO: cuadrícula de neón con pulso de escaneo
   --------------------------------------------------------- */
const floorMat = new THREE.ShaderMaterial({
  uniforms: {
    uColor: { value: new THREE.Color(CYAN) },
    uAlt: { value: new THREE.Color(MAGENTA) },
    uCenter: { value: new THREE.Vector3() },
    uTime: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec3 vWorld;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uColor; uniform vec3 uAlt; uniform vec3 uCenter; uniform float uTime;
    varying vec3 vWorld;
    float grid(vec2 p, float size, float width) {
      vec2 q = p / size;
      vec2 g = abs(fract(q - 0.5) - 0.5) / fwidth(q);
      return 1.0 - min(min(g.x, g.y) / width, 1.0);
    }
    void main() {
      vec2 p = vWorld.xz;
      float minor = grid(p, 2.0, 1.0);
      float major = grid(p, 10.0, 1.6);
      float d = length(p - uCenter.xz);
      float near = 1.0 - smoothstep(18.0, 85.0, d);
      float scan = smoothstep(1.8, 0.0, abs(d - mod(uTime * 14.0, 90.0)));
      vec3 col = vec3(0.004, 0.008, 0.016);
      col += uColor * (minor * 0.05 + major * 0.3) * near;
      col += mix(uColor, uAlt, 0.5) * scan * (0.1 + major) * near * 0.6;
      col += uColor * 0.03 * smoothstep(6.0, 0.0, d);
      gl_FragColor = vec4(col, 1.0);
    }`,
});
const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), floorMat);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

/* Montañas de alambre en el horizonte */
function mountainRing(radius, color, minH, maxH, n, opacity) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = radius + Math.random() * 12;
    pts.push(new THREE.Vector3(Math.cos(a) * r, i % 2 ? minH + Math.random() * (maxH - minH) : 0, Math.sin(a) * r));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity, fog: false }));
  scene.add(line);
  return line;
}
mountainRing(150, MAGENTA, 10, 34, 90, 0.9);
mountainRing(185, CYAN, 18, 50, 70, 0.45);

/* Partículas de "datos" que suben */
const DUST = isMobile ? 350 : 700;
const dustPos = new Float32Array(DUST * 3);
const dustSpeed = new Float32Array(DUST);
for (let i = 0; i < DUST; i++) {
  dustPos[i * 3] = (Math.random() - 0.5) * 150;
  dustPos[i * 3 + 1] = Math.random() * 30;
  dustPos[i * 3 + 2] = (Math.random() - 0.5) * 150;
  dustSpeed[i] = 0.3 + Math.random() * 1.2;
}
const dustGeo = new THREE.BufferGeometry();
dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
  color: CYAN, size: 0.14, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false,
}));
scene.add(dust);

/* Muros de energía en el borde */
const wallMat = new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.06, side: THREE.DoubleSide, depthWrite: false });
[[0, -LIMIT, 0], [0, LIMIT, 0], [-LIMIT, 0, Math.PI / 2], [LIMIT, 0, Math.PI / 2]].forEach(([x, z, r]) => {
  const w = new THREE.Mesh(new THREE.PlaneGeometry(LIMIT * 2, 4), wallMat);
  w.position.set(x, 2, z); w.rotation.y = r; scene.add(w);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(LIMIT * 2, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: CYAN }));
  edge.position.set(x, 4, z); edge.rotation.y = r; scene.add(edge);
  const base = edge.clone(); base.position.y = 0.04; scene.add(base);
});

/* Caminos de luz hacia cada nodo */
function path(x1, z1, x2, z2, color = CYAN) {
  const len = Math.hypot(x2 - x1, z2 - z1) + 0.4;
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.03, len), new THREE.MeshBasicMaterial({ color }));
  m.position.set((x1 + x2) / 2, 0.02, (z1 + z2) / 2);
  m.rotation.y = Math.atan2(x2 - x1, z2 - z1);
  scene.add(m);
}
path(-30, 0, 32, 0);
path(-30, 0, -30, -26, CYAN); path(PROJECT_X[0], -26, PROJECT_X[3], -26, CYAN);
PROJECT_X.forEach((x) => path(x, -26, x, -29, CYAN));
path(32, 0, 32, -25, MAGENTA);
path(32, 0, 32, 23, AMBER);
path(-30, 0, -30, 23, LIME); path(-32, 23, -30, 23, LIME);

/* Nombre escrito en el suelo */
const plaque = groundDecal(1024, 300, (ctx, w, h) => {
  ctx.textAlign = "center";
  ctx.shadowColor = hex(CYAN); ctx.shadowBlur = 24;
  ctx.fillStyle = "#9fdbe6"; ctx.font = "800 120px Inter, sans-serif";
  ctx.fillText(DATA.nombre, w / 2, 140, w - 80);
  ctx.shadowColor = hex(MAGENTA);
  ctx.fillStyle = hex(MAGENTA); ctx.font = "600 38px 'JetBrains Mono', monospace";
  ctx.fillText("> " + DATA.rol + "_", w / 2, 215, w - 60);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#7fa3b5"; ctx.font = "500 30px Inter, sans-serif";
  ctx.fillText("Camina hacia los nodos para conocer mi trabajo", w / 2, 272);
}, 24, 7);
plaque.position.set(0, 0.05, -8);
scene.add(plaque);

const sign = (text, x, z, color) => {
  const d = groundDecal(512, 96, (ctx, w, h) => {
    ctx.shadowColor = color; ctx.shadowBlur = 14;
    ctx.fillStyle = color; ctx.font = "700 44px 'JetBrains Mono', monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text, w / 2, h / 2);
  }, 11, 2.06);
  d.position.set(x, 0.06, z); scene.add(d);
};
sign("◀ PROYECTOS", -14, -3, hex(CYAN));
sign("◀ CONTACTO", -14, 3, hex(LIME));
sign("HABILIDADES ▶", 14, -3, hex(MAGENTA));
sign("TRAYECTORIA ▶", 14, 3, hex(AMBER));

/* ---------------------------------------------------------
   6. NODOS 3D
   --------------------------------------------------------- */
const stationFx = [];

function terminalScreen(s, index) {
  const p = DATA.proyectos[index];
  const tex = canvasTexture(512, 300, (ctx, w, h) => {
    ctx.fillStyle = "rgba(2,10,16,.9)"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = hex(s.color); ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = hex(s.color); ctx.font = "700 34px 'JetBrains Mono', monospace";
    ctx.shadowColor = hex(s.color); ctx.shadowBlur = 10;
    ctx.fillText("> " + s.label, 24, 60);
    ctx.shadowBlur = 0; ctx.fillStyle = "#dffcff"; ctx.font = "700 36px Inter, sans-serif";
    ctx.fillText(p.titulo.split(/[·:]/)[0].trim(), 24, 130, w - 48);
    ctx.fillStyle = "#7fa3b5"; ctx.font = "500 26px 'JetBrains Mono', monospace";
    ctx.fillText(p.stack.slice(0, 3).join(" · "), 24, 190, w - 48);
    ctx.fillStyle = hex(s.color); ctx.fillText("[ acceso permitido ]", 24, 260);
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true }));
  return screen;
}

STATIONS.forEach((s, idx) => {
  const g = new THREE.Group();
  g.position.set(s.x, 0, s.z);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(STATION_RADIUS - 0.25, STATION_RADIUS, 6),
    new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.8 })
  );
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03;
  const inner = new THREE.Mesh(
    new THREE.CircleGeometry(STATION_RADIUS - 0.25, 6),
    new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.05 })
  );
  inner.rotation.x = -Math.PI / 2; inner.position.y = 0.02;

  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 30, 8, 1, true),
    new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  beam.position.y = 15;

  const label = makeLabel(s.label, hex(s.color));
  label.position.y = 6.4;

  const obj = new THREE.Group();
  let spin = () => {};
  if (s.type === "terminal") {
    const base = neonBox(1.4, 1.1, 1.0, s.color); base.position.y = 0.55;
    const screen = terminalScreen(s, Number(s.id.slice(1)));
    screen.position.y = 2.8;
    obj.add(base, screen);
    spin = (t) => (screen.position.y = 2.8 + Math.sin(t * 2 + idx) * 0.12);
  } else if (s.type === "core") {
    const ico = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.7, 1)), lineMat(s.color));
    const ico2 = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.0, 0)), lineMat(CYAN));
    const heart = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    obj.add(ico, ico2, heart); obj.position.y = 3;
    spin = (t) => { ico.rotation.set(t * 0.4, t * 0.6, 0); ico2.rotation.set(-t * 0.8, 0, t * 0.5); };
  } else if (s.type === "stack") {
    const rings = [0, 1, 2, 3].map((i) => {
      const r = new THREE.Mesh(new THREE.TorusGeometry(1.5 - i * 0.22, 0.05, 6, 6), new THREE.MeshBasicMaterial({ color: i % 2 ? CYAN : s.color }));
      r.rotation.x = Math.PI / 2; r.position.y = 1 + i * 0.9; obj.add(r); return r;
    });
    spin = (t) => rings.forEach((r, i) => (r.rotation.z = t * (i % 2 ? -0.8 : 0.8)));
  } else if (s.type === "lock") {
    const body = neonBox(2.2, 1.7, 0.7, s.color); body.position.y = 2.2;
    const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.13, 8, 24, Math.PI), new THREE.MeshBasicMaterial({ color: s.color }));
    shackle.position.y = 3.05;
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.18, 16), new THREE.MeshBasicMaterial({ color: s.color }));
    hole.position.set(0, 2.25, 0.36);
    obj.add(body, shackle, hole);
    spin = (t) => { obj.rotation.y = Math.sin(t * 0.8) * 0.5; obj.position.y = Math.sin(t * 1.5) * 0.15; };
  }

  g.add(ring, inner, beam, label, obj);
  scene.add(g);
  stationFx.push({ s, ring, inner, beam, spin });
});

const projBanner = makeLabel("◆ PROYECTOS ◆", hex(CYAN));
projBanner.scale.set(14, 3.5, 1);
projBanner.position.set(-30, 10.5, -38);
scene.add(projBanner);

/* ---------------------------------------------------------
   7. FIREWALLS (fijos) Y BLOQUES DE DATOS (empujables)
   --------------------------------------------------------- */
const walls = []; // AABB {minX, maxX, minZ, maxZ}
function addFirewall(x, z, w, d, color = MAGENTA) {
  const h = 2.6;
  const box = neonBox(w, h, d, color);
  box.position.set(x, h / 2, z);
  scene.add(box);
  // franjas de energía
  for (let y = 0.5; y < h; y += 0.6) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.04, d + 0.02), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35 }));
    stripe.position.set(x, y, z); scene.add(stripe);
  }
  const tag = makeLabel("FIREWALL", hex(color));
  tag.scale.set(4, 1, 1); tag.position.set(x, h + 0.9, z); scene.add(tag);
  walls.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
}
addFirewall(15, 15, 6, 1.2); addFirewall(-15, -15, 1.2, 7); addFirewall(15, -16, 7, 1.2);
addFirewall(-16, 15, 1.2, 6); addFirewall(50, 0, 1.2, 12, AMBER); addFirewall(-50, -2, 1.2, 10, AMBER);

const pushables = [];
const rand = (a, b) => a + Math.random() * (b - a);
const CUBE_COLORS = [CYAN, MAGENTA, AMBER, LIME];

function dataCube(size) {
  const c = CUBE_COLORS[Math.floor(Math.random() * CUBE_COLORS.length)];
  const mat = new THREE.MeshStandardMaterial({ color: 0x05080d, emissive: c, emissiveIntensity: 0.08, roughness: 0.3, metalness: 0.6 });
  const m = neonBox(size, size, size, c, mat);
  m.position.y = size / 2;
  const g = new THREE.Group(); g.add(m);
  return { mesh: g, inner: m, r: size * 0.65, size };
}

function insideWall(x, z, pad) {
  return walls.some((w) => x > w.minX - pad && x < w.maxX + pad && z > w.minZ - pad && z < w.maxZ + pad);
}
function freeSpot() {
  for (let i = 0; i < 60; i++) {
    const x = rand(-58, 58), z = rand(-58, 58);
    if (Math.hypot(x, z - 4) < 12 || Math.hypot(x, z + 8) < 13) continue;
    if (STATIONS.some((s) => Math.hypot(x - s.x, z - s.z) < STATION_RADIUS + 3)) continue;
    if (insideWall(x, z, 2.5) || pushables.some((p) => Math.hypot(x - p.x, z - p.z) < 3)) continue;
    return [x, z];
  }
  return [rand(-58, 58), rand(-58, 58)];
}
function addCube(x, z, size) {
  const o = dataCube(size);
  Object.assign(o, { x, z, vx: 0, vz: 0 });
  o.mesh.position.set(x, 0, z);
  o.mesh.rotation.y = rand(0, Math.PI);
  scene.add(o.mesh); pushables.push(o);
}
for (let i = 0; i < (isMobile ? 16 : 26); i++) addCube(...freeSpot(), rand(0.9, 1.6));
[[-5, 3], [-6.2, 3], [-5.6, 4.1], [5, 3.5], [6.2, 4.2]].forEach(([x, z]) => addCube(x, z, 1));

/* ---------------------------------------------------------
   8. PERSONAJE (procedural, estilo traje de neón)
   --------------------------------------------------------- */
const player = new THREE.Group();     // raíz: posición y rotación
const avatar = new THREE.Group();     // cuerpo procedural
player.add(avatar);
avatar.scale.setScalar(2.1);
scene.add(player);

const suit = new THREE.MeshStandardMaterial({ color: 0x1a2733, roughness: 0.3, metalness: 0.7 });
const SUIT_GLOW = 0x9ffcff;
const glowMat = new THREE.MeshBasicMaterial({ color: SUIT_GLOW });

/** Segmento que cuelga de su articulación (pivote arriba). */
function limb(w, h, d) {
  const pivot = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, suit); m.position.y = -h / 2;
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), lineMat(SUIT_GLOW)); e.position.y = -h / 2;
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.025, h * 0.8, 0.025), glowMat);
  strip.position.set(0, -h / 2, d / 2 + 0.005);
  pivot.add(m, e, strip);
  return pivot;
}

const hips = new THREE.Group(); hips.position.y = 0.95; avatar.add(hips);
const pelvis = neonBox(0.42, 0.18, 0.24, SUIT_GLOW, suit); hips.add(pelvis);

const spine = new THREE.Group(); spine.position.y = 0.05; hips.add(spine);
const torso = neonBox(0.5, 0.6, 0.27, SUIT_GLOW, suit); torso.position.y = 0.36; spine.add(torso);
const core = new THREE.Mesh(new THREE.CircleGeometry(0.07, 6), glowMat); core.position.set(0, 0.48, 0.14); spine.add(core);
const chestLine = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.42, 0.01), glowMat); chestLine.position.set(0, 0.25, 0.14); spine.add(chestLine);
const belt = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.035, 0.26), glowMat); belt.position.y = 0.06; spine.add(belt);

const head = new THREE.Group(); head.position.y = 0.72; spine.add(head);
const skull = neonBox(0.27, 0.3, 0.29, SUIT_GLOW, suit); skull.position.y = 0.17; head.add(skull);
const visor = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.06, 0.02), glowMat); visor.position.set(0, 0.2, 0.15); head.add(visor);

const shoulderL = limb(0.13, 0.32, 0.13); shoulderL.position.set(0.33, 0.6, 0); spine.add(shoulderL);
const shoulderR = limb(0.13, 0.32, 0.13); shoulderR.position.set(-0.33, 0.6, 0); spine.add(shoulderR);
const elbowL = limb(0.11, 0.3, 0.11); elbowL.position.y = -0.32; shoulderL.add(elbowL);
const elbowR = limb(0.11, 0.3, 0.11); elbowR.position.y = -0.32; shoulderR.add(elbowR);

const hipL = limb(0.17, 0.45, 0.18); hipL.position.set(0.12, -0.05, 0); hips.add(hipL);
const hipR = limb(0.17, 0.45, 0.18); hipR.position.set(-0.12, -0.05, 0); hips.add(hipR);
const kneeL = limb(0.15, 0.37, 0.15); kneeL.position.y = -0.45; hipL.add(kneeL);
const kneeR = limb(0.15, 0.37, 0.15); kneeR.position.y = -0.45; hipR.add(kneeR);
[kneeL, kneeR].forEach((k) => {
  const foot = neonBox(0.16, 0.08, 0.3, SUIT_GLOW, suit);
  foot.position.set(0, -0.41, 0.05); k.add(foot);
});

// Sombra falsa y luz que acompaña al personaje
const blob = new THREE.Mesh(new THREE.CircleGeometry(0.9, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false }));
blob.rotation.x = -Math.PI / 2; blob.position.y = 0.03; player.add(blob);
const aura = new THREE.PointLight(CYAN, 18, 12, 2); aura.position.set(0, 3, 1.5); player.add(aura);

/* Modelo opcional de Blender (.glb) */
let mixer = null;
const actions = {};
let currentAction = null;
new GLTFLoader().load(MODEL_URL, (gltf) => {
  const model = gltf.scene;
  const box = new THREE.Box3().setFromObject(model);
  const height = box.max.y - box.min.y || 1;
  model.scale.setScalar(3.8 / height);
  model.position.y = -box.min.y * (3.8 / height);
  player.add(model);
  avatar.visible = false;
  mixer = new THREE.AnimationMixer(model);
  gltf.animations.forEach((clip) => {
    const n = clip.name.toLowerCase();
    const k = /run|correr/.test(n) ? "run" : /walk|caminar/.test(n) ? "walk" : /idle|reposo/.test(n) ? "idle" : null;
    if (k) actions[k] = mixer.clipAction(clip);
  });
  currentAction = actions.idle || actions.walk || null;
  currentAction?.play();
}, undefined, () => { /* sin modelo: se queda el personaje procedural */ });

function playAction(name) {
  const next = actions[name] || actions.walk || actions.idle;
  if (!next || next === currentAction) return;
  next.reset().fadeIn(0.25).play();
  currentAction?.fadeOut(0.25);
  currentAction = next;
}

/* ---------------------------------------------------------
   9. CONTROLES
   --------------------------------------------------------- */
const keys = { forward: false, back: false, left: false, right: false, boost: false };
const KEYMAP = {
  KeyW: "forward", ArrowUp: "forward", KeyS: "back", ArrowDown: "back",
  KeyA: "left", ArrowLeft: "left", KeyD: "right", ArrowRight: "right",
  ShiftLeft: "boost", ShiftRight: "boost",
};
let started = false;

addEventListener("keydown", (e) => {
  if (e.code === "Escape") return closePanel(true);
  if (!started) return;
  if (KEYMAP[e.code]) { keys[KEYMAP[e.code]] = true; e.preventDefault(); onFirstMove(); }
  if (e.code === "KeyR") resetPlayer();
});
addEventListener("keyup", (e) => { if (KEYMAP[e.code]) keys[KEYMAP[e.code]] = false; });
addEventListener("blur", () => Object.keys(keys).forEach((k) => (keys[k] = false)));

document.querySelectorAll("#touch button").forEach((btn) => {
  const k = btn.dataset.key;
  const on = (e) => { e.preventDefault(); keys[k] = true; btn.classList.add("is-pressed"); onFirstMove(); };
  const off = () => { keys[k] = false; btn.classList.remove("is-pressed"); };
  btn.addEventListener("pointerdown", on);
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => btn.addEventListener(ev, off));
});

const hint = document.getElementById("hint");
let firstMoveDone = false;
function onFirstMove() {
  if (firstMoveDone) return;
  firstMoveDone = true;
  setTimeout(() => hint.classList.add("is-faded"), 5000);
}

/* ---------------------------------------------------------
   10. PANEL DE INFORMACIÓN
   --------------------------------------------------------- */
const panelEl = document.getElementById("panel");
const panelContent = document.getElementById("panel-content");
let openStation = null;
let dismissedStation = null;

const tags = (arr) => `<ul class="tags">${arr.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const metrics = (arr) => `<dl class="metrics">${arr.map(([v, l]) => `<div><dt>${v}</dt><dd>${l}</dd></div>`).join("")}</dl>`;
const ext = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

function panelHTML(id) {
  if (id.startsWith("p")) {
    const i = Number(id.slice(1));
    const p = DATA.proyectos[i];
    return `
      <p class="panel__kicker">&gt; proyecto_${String(i + 1).padStart(2, "0")}</p>
      <h2>${p.titulo}</h2>
      ${p.etiqueta ? `<p class="panel__badge">🎓 ${p.etiqueta}</p>` : ""}
      <img src="${p.img}" alt="Captura de ${p.titulo}" width="640" height="360">
      <p>${p.problema}</p>
      ${tags(p.stack)}
      ${p.arquitectura ? `<h3>Arquitectura</h3><ul>${p.arquitectura.map((a) => `<li>${a}</li>`).join("")}</ul>` : ""}
      ${p.seguridad ? `<h3>Seguridad aplicada</h3><ul>${p.seguridad.map((a) => `<li>${a}</li>`).join("")}</ul>` : ""}
      ${p.galeria ? `<div class="gallery">${p.galeria.map(([src, cap]) => `<figure><img src="${src}" alt="${cap} de ${p.titulo}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join("")}</div>` : ""}
      ${p.retos ? `<h3>Retos técnicos</h3><ul>${p.retos.map((a) => `<li>${a}</li>`).join("")}</ul>` : ""}
      ${p.metricas ? `<h3>Resultados</h3>${metrics(p.metricas)}` : ""}
      <div class="panel__links">${p.codigo ? ext(p.codigo, "Código →") : ""}${p.demo ? ext(p.demo, "Demo →") : ""}</div>`;
  }
  if (id === "habilidades") {
    return `
      <p class="panel__kicker">&gt; stack_tecnológico</p>
      <h2>Habilidades</h2>
      ${Object.entries(DATA.habilidades).map(([area, list]) => `<h3>${area}</h3>${tags(list)}`).join("")}`;
  }
  if (id === "trayectoria") {
    return `
      <p class="panel__kicker">&gt; formación_y_logros</p>
      <h2>Trayectoria</h2>
      ${DATA.trayectoria.map(([fecha, t, d]) => `<h3>${t}</h3><p><strong>${fecha}</strong> · ${d}</p>`).join("")}`;
  }
  return `
    <p class="panel__kicker">&gt; canal_seguro</p>
    <h2>Contacto</h2>
    <p>${DATA.propuesta}</p>
    <ul>
      <li>Correo: <a href="mailto:${DATA.correo}">${DATA.correo}</a></li>
      <li>GitHub: ${ext(DATA.github, DATA.github.replace("https://", ""))}</li>
      <li>LinkedIn: ${ext(DATA.linkedin, DATA.linkedin.replace("https://www.", ""))}</li>
    </ul>
    <div class="panel__links">
      <a href="${DATA.cv}" download>⬇ Descargar CV</a>
      <a href="index.html#contacto">Formulario de contacto →</a>
    </div>`;
}

function openPanel(id) {
  if (openStation === id) return;
  openStation = id;
  panelContent.innerHTML = panelHTML(id);
  panelEl.hidden = false;
  panelEl.scrollTop = 0;
}
function closePanel(byUser = false) {
  if (byUser && openStation) dismissedStation = openStation;
  openStation = null;
  panelEl.hidden = true;
}
document.getElementById("panel-close").addEventListener("click", () => closePanel(true));

document.querySelectorAll("[data-goto]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const s = STATIONS.find((st) => st.group === btn.dataset.goto);
    state.x = s.x; state.z = s.z + 2.5; state.vx = state.vz = 0; state.yaw = Math.PI;
    dismissedStation = null;
    camTarget.set(state.x, 0, state.z);
    camera.position.copy(camTarget).add(camOffset());
    btn.blur();
  });
});

/* ---------------------------------------------------------
   11. MOVIMIENTO, COLISIONES Y ANIMACIÓN
   --------------------------------------------------------- */
const START = { x: 0, z: 5, yaw: Math.PI };
const state = { ...START, vx: 0, vz: 0, phase: 0 };
const PLAYER_R = 0.7;
const WALK = 6, RUN = 11.5;

function resetPlayer() { Object.assign(state, START, { vx: 0, vz: 0 }); }

function pushOutOfWalls(o, r) {
  for (const w of walls) {
    const cx = THREE.MathUtils.clamp(o.x, w.minX, w.maxX);
    const cz = THREE.MathUtils.clamp(o.z, w.minZ, w.maxZ);
    const dx = o.x - cx, dz = o.z - cz, d = Math.hypot(dx, dz);
    if (d < r) {
      const nx = d > 0 ? dx / d : 1, nz = d > 0 ? dz / d : 0;
      o.x = cx + nx * r; o.z = cz + nz * r;
      const dot = o.vx * nx + o.vz * nz;
      if (dot < 0) { o.vx -= dot * nx; o.vz -= dot * nz; }
      return { nx, nz };
    }
  }
  return null;
}

const camOffset = () => (innerHeight > innerWidth ? new THREE.Vector3(0, 13, 15) : new THREE.Vector3(0, 7.5, 11));
const camTarget = new THREE.Vector3(START.x, 0, START.z - 4);
camera.position.set(0, 30, 40);

function update(dt, t) {
  /* --- Entrada relativa a la cámara (que mira hacia -z) --- */
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  let iz = (keys.back ? 1 : 0) - (keys.forward ? 1 : 0);
  const len = Math.hypot(ix, iz);
  if (len) { ix /= len; iz /= len; }
  const target = len ? (keys.boost ? RUN : WALK) : 0;
  const k = 1 - Math.exp(-10 * dt);
  state.vx += (ix * target - state.vx) * k;
  state.vz += (iz * target - state.vz) * k;

  state.x += state.vx * dt;
  state.z += state.vz * dt;

  // límites y firewalls
  const L = LIMIT - 1;
  if (Math.abs(state.x) > L) { state.x = Math.sign(state.x) * L; state.vx = 0; }
  if (Math.abs(state.z) > L) { state.z = Math.sign(state.z) * L; state.vz = 0; }
  pushOutOfWalls(state, PLAYER_R);

  const speed = Math.hypot(state.vx, state.vz);
  if (speed > 0.3) {
    const targetYaw = Math.atan2(state.vx, state.vz);
    let diff = targetYaw - state.yaw;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    state.yaw += diff * (1 - Math.exp(-12 * dt));
  }

  /* --- Empujar bloques de datos --- */
  for (const o of pushables) {
    const dx = o.x - state.x, dz = o.z - state.z, d = Math.hypot(dx, dz), min = o.r + PLAYER_R;
    if (d < min && d > 0) {
      const nx = dx / d, nz = dz / d;
      o.x = state.x + nx * min; o.z = state.z + nz * min;
      const push = Math.max(0, state.vx * nx + state.vz * nz) * 1.3 + 0.6;
      o.vx += nx * push; o.vz += nz * push;
    }
  }
  const damp = Math.exp(-2.4 * dt);
  for (let i = 0; i < pushables.length; i++) {
    const o = pushables[i];
    o.x += o.vx * dt; o.z += o.vz * dt;
    o.vx *= damp; o.vz *= damp;
    if (Math.abs(o.x) > LIMIT - o.r) { o.x = Math.sign(o.x) * (LIMIT - o.r); o.vx *= -0.5; }
    if (Math.abs(o.z) > LIMIT - o.r) { o.z = Math.sign(o.z) * (LIMIT - o.r); o.vz *= -0.5; }
    const hit = pushOutOfWalls(o, o.r);
    if (hit) { o.vx += hit.nx * 0.5; o.vz += hit.nz * 0.5; }
    for (let j = i + 1; j < pushables.length; j++) {
      const b = pushables[j];
      const dx = b.x - o.x, dz = b.z - o.z, d = Math.hypot(dx, dz), min = o.r + b.r;
      if (d < min && d > 0) {
        const nx = dx / d, nz = dz / d, half = (min - d) / 2;
        o.x -= nx * half; o.z -= nz * half; b.x += nx * half; b.z += nz * half;
        const rel = (b.vx - o.vx) * nx + (b.vz - o.vz) * nz;
        if (rel < 0) { o.vx += rel * nx; o.vz += rel * nz; b.vx -= rel * nx; b.vz -= rel * nz; }
      }
    }
    const sp = Math.hypot(o.vx, o.vz);
    o.mesh.position.set(o.x, 0, o.z);
    if (sp > 0.05) o.mesh.rotation.y += sp * dt * 0.5;
    o.inner.position.y = o.size / 2 + Math.sin(t * 2 + o.x) * 0.05;
  }

  /* --- Animación del personaje --- */
  player.position.set(state.x, 0, state.z);
  player.rotation.y = state.yaw;

  if (mixer) {
    mixer.update(dt);
    playAction(speed < 0.4 ? "idle" : speed < WALK + 1 ? "walk" : "run");
  } else {
    const amp = THREE.MathUtils.clamp(speed / WALK, 0, 1);        // 0 = quieto, 1 = caminando
    const run = THREE.MathUtils.clamp((speed - WALK) / (RUN - WALK), 0, 1); // extra al correr
    state.phase += dt * speed * 1.55;
    const s = Math.sin(state.phase), c = Math.cos(state.phase);
    const legA = (0.65 + run * 0.35) * amp;
    hipL.rotation.x = -s * legA;
    hipR.rotation.x = s * legA;
    kneeL.rotation.x = (0.15 + Math.max(0, c) * (0.7 + run * 0.6)) * amp;
    kneeR.rotation.x = (0.15 + Math.max(0, -c) * (0.7 + run * 0.6)) * amp;
    const armA = (0.55 + run * 0.4) * amp;
    shoulderL.rotation.x = s * armA;
    shoulderR.rotation.x = -s * armA;
    shoulderL.rotation.z = 0.08; shoulderR.rotation.z = -0.08;
    elbowL.rotation.x = elbowR.rotation.x = -(0.2 + 0.5 * amp + run * 0.6);
    hips.position.y = 0.95 + Math.abs(c) * 0.06 * amp - run * 0.04 + Math.sin(t * 2) * 0.008 * (1 - amp);
    spine.rotation.x = 0.04 * amp + run * 0.18;
    spine.rotation.y = s * 0.08 * amp;
    head.rotation.x = -spine.rotation.x * 0.6;
    const pulse = 0.6 + Math.sin(t * 4) * 0.4;
    glowMat.color.setHex(SUIT_GLOW).multiplyScalar(0.8 + pulse * 0.4);
  }

  /* --- Nodos --- */
  let near = null;
  for (const st of stationFx) {
    st.spin(t);
    const d = Math.hypot(state.x - st.s.x, state.z - st.s.z);
    const inside = d < STATION_RADIUS;
    st.ring.material.opacity = inside ? 1 : 0.55 + Math.sin(t * 3) * 0.25;
    st.inner.material.opacity = inside ? 0.18 : 0.05;
    st.beam.material.opacity = inside ? 0.9 : 0.45;
    if (inside) near = st.s.id;
  }
  if (near && near !== dismissedStation) openPanel(near);
  if (!near) { dismissedStation = null; if (openStation) closePanel(); }

  /* --- Ambiente --- */
  const pos = dustGeo.attributes.position.array;
  for (let i = 0; i < DUST; i++) {
    pos[i * 3 + 1] += dustSpeed[i] * dt;
    if (pos[i * 3 + 1] > 30) pos[i * 3 + 1] = 0;
  }
  dustGeo.attributes.position.needsUpdate = true;
  floorMat.uniforms.uTime.value = t;
  floorMat.uniforms.uCenter.value.set(state.x, 0, state.z);

  /* --- Cámara --- */
  const look = new THREE.Vector3(state.x + state.vx * 0.25, 1.2, state.z + state.vz * 0.25);
  camTarget.lerp(look, 1 - Math.exp(-5 * dt));
  camera.position.lerp(camTarget.clone().add(camOffset()), 1 - Math.exp(-4 * dt));
  camera.lookAt(camTarget);
}

/* ---------------------------------------------------------
   12. ARRANQUE
   --------------------------------------------------------- */
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05);
  update(dt, clock.elapsedTime);
  composer.render();
});

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
});

window.__worldReady = true;
const loader = document.getElementById("loader");
const startBtn = document.getElementById("start-btn");
document.getElementById("loader-text").textContent = "> acceso concedido. bienvenido al sistema_";
startBtn.hidden = false;
startBtn.focus();
startBtn.addEventListener("click", () => {
  started = true;
  loader.classList.add("is-hidden");
  setTimeout(() => (loader.hidden = true), 700);
  startBtn.blur();
});
})().catch((err) => {
  console.error(err);
  document.getElementById("loader-text").innerHTML =
    'No se pudo cargar el mundo 3D (revisa tu conexión a internet). <a href="index.html">Ver portafolio clásico</a>';
});

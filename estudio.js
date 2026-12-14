import * as T from "./vendor/three/three.module.js";
import { validar, grupo, caixa, predio, apartamento } from "./modelo.js";
const $ = (id) => document.getElementById(id),
  c = $("filme"),
  ctx = c.getContext("2d"),
  W = 1080,
  H = 1920;
const r = new T.WebGLRenderer({
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true,
});
r.setSize(W, H);
const cam = new T.PerspectiveCamera(40, W / H, 0.1, 350),
  scene = new T.Scene(),
  sun = new T.DirectionalLight("#fff2df", 2.3),
  sky = new T.HemisphereLight("#f4fcff", "#ac9280", 2);
sun.position.set(8, 16, 11);
scene.add(sun, sky);
r.shadowMap.enabled = true;
r.shadowMap.type = T.PCFShadowMap;
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -16,
  right: 16,
  top: 18,
  bottom: -16,
  near: 0.1,
  far: 55,
});
sun.shadow.normalBias = 0.035;
sun.shadow.bias = -0.0003;
sun.position.multiplyScalar(1.6);
let seed = 19;
function rnd() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const map = document.createElement("canvas");
map.width = map.height = 2048;
const g = map.getContext("2d");
g.fillStyle = "#83958b";
g.fillRect(0, 0, 2048, 2048);
for (let i = -1; i < 19; i++)
  for (let j = -1; j < 19; j++) {
    let x = 64 + i * 120,
      y = 64 + j * 120;
    g.fillStyle = rnd() > 0.85 ? "#446655" : "#637771";
    g.fillRect(x + 5, y + 5, 110, 110);
    for (let k = 0; k < 7; k++) {
      g.fillStyle = rnd() > 0.4 ? "#768880" : "#586c67";
      g.fillRect(
        x + 10 + rnd() * 60,
        y + 10 + rnd() * 60,
        12 + rnd() * 32,
        12 + rnd() * 32,
      );
    }
  }
g.fillStyle = "#275564";
g.beginPath();
g.ellipse(1480, 680, 184, 530, 0.48, 0, 7);
g.fill();
g.strokeStyle = "#d1c9ab";
g.lineWidth = 8;
g.stroke();
g.fillStyle = "#b7b7a1";
g.fillRect(927, 943, 194, 162);
const tex = new T.CanvasTexture(map);
tex.colorSpace = T.SRGBColorSpace;
const base = grupo(scene),
  ground = new T.Mesh(
    new T.PlaneGeometry(160, 160),
    new T.MeshStandardMaterial({ map: tex }),
  );
ground.receiveShadow = true;
ground.rotation.x = -Math.PI / 2;
base.add(ground);
for (let j = 0; j < 200; j++) {
  let x = rnd() * 72 - 36,
    z = rnd() * 72 - 36;
  if (
    (x > 9 && z < 0) ||
    (Math.abs(x) < 7 && Math.abs(z) < 6) ||
    (x > 17 && z < 1)
  )
    continue;
  const h = rnd() * 1.7 + 0.6;
  caixa(
    base,
    j % 2 ? "#345d4a" : "#52735c",
    x,
    h * 0.5,
    z,
    0.44,
    h,
    0.44,
    new T.ConeGeometry(1, 1, 7),
  );
}
let obj, plans, f, photo;
const ease = (x) => {
  x = Math.min(1, Math.max(0, x));
  return x * x * (3 - 2 * x);
};
const lerp = (a, b, k) => a + (b - a) * k;
const gold = "#ffd589",
  white = "#fffdf6";
function label(s, y, size, color = white, weight = 600, x = 540, max = 892) {
  ctx.save();
  ctx.textAlign = "center";
  ctx.font = weight + " " + size + "px Sora";
  ctx.fillStyle = color;
  ctx.fillText(s, x, y, max);
  ctx.restore();
}
function toScreen(x, y, z) {
  let v = new T.Vector3(x, y, z).project(cam);
  return [(1 + v.x) * 540, (1 - v.y) * 960];
}
function view(x, y, z, a, b, d) {
  cam.position.set(x, y, z);
  cam.lookAt(a, b, d);
  cam.updateMatrixWorld();
}
function pin(x, y, k = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-8, -18, -48, -58, -48, -84);
  ctx.arc(0, -84, 48, Math.PI, Math.PI * 2);
  ctx.bezierCurveTo(48, -58, 8, -18, 0, 0);
  ctx.fill();
  ctx.fillStyle = "#172927";
  ctx.beginPath();
  ctx.arc(0, -84, 17, 0, 7);
  ctx.fill();
  ctx.restore();
}
function pill(s, x, y) {
  ctx.font = "500 36px Sora";
  const w = Math.min(860, ctx.measureText(s).width + 70);
  x = Math.max(w / 2 + 70, Math.min(x, W - w / 2 - 95));
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 53, w, 78, 39);
  ctx.fillStyle = "#0c2022ed";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = gold;
  ctx.stroke();
  label(s, y, 36, white, 500, x, w - 40);
}
const promo = [
  [0, 16, 3, "ImobDraw63", "Seu imóvel em 3D"],
  [3, 2, 3, "Uma ficha", "vira uma maquete"],
  [6, 9, 3.5, "Mostre o entorno", "Mapa ilustrativo"],
  [9, 13, 3.4, "Mude a luz", "do dia para a noite"],
  [12, 17, 2.5, "Separe os andares", "Veja cada pavimento"],
  [15, 20, 2.93, "Entre pela janela", "Explore a planta"],
  [18, 26, 3.5, "Troque a unidade", "Compare os espaços"],
  [21, 31, 3.5, "Edite a ficha", "Exporte o vídeo"],
  [24, 35, 3, "Qual imóvel você", "mostraria primeiro?"],
];
function draw(time, ad = false) {
  let s = ad ? promo.filter((a) => a[0] <= time).at(-1) : null;
  let t = ad ? s[1] + ((time - s[0]) * s[2]) / 3 : time;
  const k = (a, b) => ease((t - a) / (b - a)),
    night = k(13, 16) * (1 - k(30, 32)),
    blow = k(16, 18) * (1 - k(19, 20.4)),
    n = f.andares;
  const floor = t >= 22 && t < 30,
    idx = t < 26 ? 0 : 1,
    u = f.unidades[idx],
    route = t >= 9 && t < 13.2;
  obj.torre.visible = base.visible = !floor;
  plans.forEach((a, i) => (a.visible = floor && i === idx));
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#081d21");
  bg.addColorStop(0.65, "#23413d");
  bg.addColorStop(1, "#0b1b20");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  sky.intensity = 2.05 - night * 1.42;
  sun.intensity = 2.12 - night * 1.54;
  ground.material.color.setScalar(0.47 - 0.23 * night);
  obj.vidro.emissive.set("#ffae4f").multiplyScalar(night * 1.72);
  obj.pisos.forEach((a, i) => {
    let m = k(1.45 + i * 0.54, 2.55 + i * 0.54);
    a.visible = m > 0;
    a.position.y = 0.23 + i * (2.78 + blow * 1.16);
    a.scale.y = Math.max(0.001, m);
  });
  const h = n * 2.78 + 2,
    center = (h + blow * n * 1.16) * 0.46;
  let angle =
    -0.8 +
    1.76 * k(2, 9) -
    1.76 * k(13, 18) +
    0.8 * k(18, 20.5) +
    0.46 * k(30, 34) -
    0.72 * k(34, 40);
  let dist =
    35 +
    Math.max(0, n - 4) * 3.8 +
    blow * 4 +
    k(34, 36) * 5 +
    2 * Math.sin(t * 0.78);
  const wide = k(7.7, 10) * (1 - k(12.1, 14)),
    start = 1 - k(0.15, 3),
    zoom = k(20.2, 21.8) * (1 - k(22, 23)),
    cx = wide * 9;
  let z = dist * Math.cos(angle),
    y = center + 10 + 3 * Math.sin(t * 0.66),
    x = dist * Math.sin(angle);
  const entry = 0.23 + 2.78 * Math.floor(n / 2) + 1.63;
  view(
    lerp(x * (1 - start) * (1 - wide) + cx, 0, zoom),
    lerp(y + start * 31 + wide * 64, entry, zoom),
    lerp(z + wide * 6, 3.2, zoom),
    cx,
    lerp(
      center * (1 - start) * (1 - wide) + 1.2 - 2.8 * k(34, 35),
      entry,
      zoom,
    ),
    -wide * 8,
  );
  if (floor) {
    let p = ((t - 22) % 4) / 4,
      sw = k(25.63, 26.37);
    let offset = idx ? 1 - sw : -sw;
    plans[idx].position.x = offset * 19;
    const scale = Math.sqrt(u.area / 70);
    plans[idx].scale.x = 0.95 + 0.09 * (scale - 1);
    view(
      3 * Math.cos(p * 3.14),
      22.1 - 1.6 * p,
      13 - 3 * p,
      0,
      0.65,
      -2.5 + 4.3 * p,
    );
  }
  r.render(scene, cam);
  ctx.drawImage(r.domElement, 0, 0);
  if (t < 2) {
    const [a, b] = toScreen(0, 0, 0);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(a, b, 92 + 45 * t, 65 + 33 * t, 0, 0, 7);
    ctx.stroke();
    pin(a, b, 1.2);
  }
  if (route) {
    const pts = [
      [0, 0],
      [0, -9.38],
      [9.38, -9.38],
      [18.75, -9.38],
      [18.75, -12.9],
    ].map(([x, z]) => toScreen(x, 0.25, z));
    ctx.lineWidth = 10;
    ctx.strokeStyle = gold;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(...pts[0]);
    let l = 4 * k(9, 11.8);
    for (let i = 1; i <= Math.ceil(l); i++) {
      let v = Math.min(1, Math.max(0, l - i + 1));
      ctx.lineTo(...pts[i].map((a, j) => lerp(pts[i - 1][j], a, v)));
    }
    ctx.stroke();
    for (const [i, s] of [
      [2, "Praça"],
      [4, "Lago"],
    ])
      if (l >= i - 0.04) {
        const [a, b] = pts[i];
        pin(a, b, 0.68);
        pill(s, a, b - 117);
      }
  }
  if (floor) {
    let p = (t - 22) % 4;
    if (p > 0.48 && p < 3.58) {
      const [a, b] = toScreen(p < 2 ? -1.5 : -2, 1, p < 2 ? -2.4 : 3.8);
      pill(p < 2 ? "Sala de estar" : "Quarto", a, b);
    }
  }
  if (t >= 31 && photo) {
    ctx.save();
    ctx.globalAlpha = k(31, 32) * (1 - k(34, 35));
    let z = Math.max(W / photo.width, H / photo.height);
    ctx.drawImage(
      photo,
      (W - photo.width * z) / 2,
      (H - photo.height * z) / 2,
      photo.width * z,
      photo.height * z,
    );
    ctx.restore();
  }
  const shade = ctx.createLinearGradient(0, 0, 0, H);
  shade.addColorStop(0, "#061719ff");
  shade.addColorStop(0.18, "#081a1de8");
  shade.addColorStop(0.29, "#07171a00");
  shade.addColorStop(0.71, "#06191b00");
  shade.addColorStop(0.89, "#051719eb");
  shade.addColorStop(1, "#041316");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H);
  let lines =
    t < 2
      ? [f.local, "Uma nova perspectiva"]
      : t < 5
        ? [f.nome, "Do chão ao terraço"]
        : t < 9
          ? ["Madeira e vidro", "Varandas abertas"]
          : t < 13.2
            ? ["Mapa ilustrativo", "Praça e lago"]
            : t < 16
              ? ["Ao anoitecer", "A casa se ilumina"]
              : t < 20
                ? [n + " andares", "Duas plantas"]
                : t < 22
                  ? ["Por dentro", f.unidades[0].nome]
                  : floor
                    ? [
                        u.nome,
                        u.quartos +
                          " quarto" +
                          (u.quartos === 2 ? "s" : "") +
                          "  ·  " +
                          u.area +
                          " m²",
                      ]
                    : t < 35
                      ? [
                          f.nome,
                          photo && t >= 32
                            ? "Fachada do imóvel"
                            : "Vista da fachada",
                        ]
                      : [f.local, f.nome];
  if (ad) lines = s.slice(3);
  label(
    ad
      ? "I N E M A   /   F I L M E S"
      : "I M O B D R A W 6 3    /    " + (floor ? "P L A N T A" : "3 D"),
    230,
    30,
    gold,
    500,
  );
  label(lines[0], 334, 75, white, 650);
  label(lines[1], 424, 67, gold, 500);
  if (t >= 35) {
    ctx.fillStyle = "#091b1eea";
    ctx.fillRect(0, 1270, W, 650);
    label(ad ? "ImobDraw63" : f.preco, 1350, 68, gold);
    label(ad ? "Grátis no arckhe" : f.contato, 1440, 55);
    if (ad) label("direto na internet", 1500, 36, white, 400);
  } else if (ad)
    pill(
      "ImobDraw63    /    " + String(s[0] / 3 + 1).padStart(2, "0"),
      540,
      1460,
    );
  label("EXEMPLO ILUSTRATIVO", 1640, 28, "#e1ebe6", 500);
  if (t > 21.22 && t < 22.55) {
    ctx.fillStyle =
      "rgba(255,222,159," + k(21.22, 21.91) * (1 - k(22, 22.55)) + ")";
    ctx.fillRect(0, 0, W, H);
  }
}
let playing = false,
  epoch = 0;
const ad = () => $("modo").value === "promo";
function stop() {
  playing = false;
  $("play").textContent = "Reproduzir";
}
async function load(data) {
  const v = validar(data);
  let img = null;
  if (v.foto) {
    img = new Image();
    img.src = v.foto;
    await img.decode();
  }
  if (obj) {
    scene.remove(obj.torre, ...plans);
    obj.vidro.dispose();
  }
  f = v;
  photo = img;
  obj = predio(scene, f);
  plans = f.unidades.map((u) => apartamento(scene, u.quartos));
  stop();
  $("tempo").value = 0;
  draw(0, ad());
}
function tick(now) {
  if (!playing) return;
  let t = (now - epoch) / 1000;
  if (t >= +$("tempo").max) {
    stop();
    $("tempo").value = 0;
    return;
  }
  $("tempo").value = t;
  draw(t, ad());
  requestAnimationFrame(tick);
}
$("play").onclick = () => {
  if (playing) return stop();
  playing = true;
  epoch = performance.now() - $("tempo").value * 1000;
  $("play").textContent = "Pausar";
  requestAnimationFrame(tick);
};
$("tempo").oninput = () => {
  stop();
  draw(+$("tempo").value, ad());
};
$("modo").onchange = () => {
  stop();
  $("tempo").max = ad() ? 29 : 40;
  $("tempo").value = 0;
  draw(0, ad());
};
for (let id of ["aplicar", "salvar"])
  $(id).onclick = async () => {
    try {
      const v = validar(JSON.parse($("dados").value));
      $("erro").textContent = "";
      if (id === "aplicar") {
        await load(v);
        campos(structuredClone(v));
        $("erro").textContent = "Ficha aplicada.";
        return;
      }
      const a = document.createElement("a");
      a.download = "ficha.json";
      a.href =
        "data:application/json;charset=utf-8," +
        encodeURIComponent(JSON.stringify(v, null, 2));
      a.click();
    } catch (e) {
      $("erro").textContent = e.message;
    }
  };
await document.fonts.load("600 72px Sora");
$("dados").value = await (await fetch("ficha.json")).text();
await load(JSON.parse($("dados").value));
window.frame = (t, a) => {
  draw(t, a);
  return c.toDataURL("image/jpeg", 0.96).split(",")[1];
};
window.PRONTO = true;
function campos(v) {
  const box = $("campos");
  box.replaceChildren();
  function campo(obj, k, title) {
    let label = document.createElement("label"),
      inp = document.createElement("input");
    label.textContent = title;
    const number = typeof obj[k] === "number";
    inp.type = number ? "number" : "text";
    inp.value = obj[k];
    inp.oninput = () => {
      obj[k] = number ? Number(inp.value) : inp.value;
      $("dados").value = JSON.stringify(v, null, 2);
    };
    label.append(inp);
    box.append(label);
  }
  for (const [k, title] of Object.entries({
    nome: "Empreendimento",
    local: "Bairro",
    andares: "Andares",
    madeira: "Madeira · cor",
    preco: "Preço",
    contato: "Contato",
  }))
    campo(v, k, title);
  v.unidades.forEach((u, i) => {
    campo(u, "nome", "Unidade " + (i + 1));
    campo(u, "area", "Área em m²");
    campo(u, "quartos", "Quartos");
  });
}
campos(structuredClone(f));
$("dados").onchange = () => {
  try {
    campos(validar(JSON.parse($("dados").value)));
    $("erro").textContent = "";
  } catch (e) {
    $("erro").textContent = e.message;
  }
};

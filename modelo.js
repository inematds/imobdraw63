import * as T from "./vendor/three/three.module.js";
export function validar(f) {
  const texto = (v, l) => typeof v === "string" && v.trim() && v.length <= l;
  if (![f.nome, f.local, f.preco, f.contato].every((v) => texto(v, 28)))
    throw Error("Preencha nome, local, preço e contato com até 28 caracteres.");
  if (
    !Number.isInteger(f.andares) ||
    f.andares < 2 ||
    f.andares > 6 ||
    !/^#[0-9a-f]{6}$/i.test(f.madeira)
  )
    throw Error("Use 2 a 6 andares e cor #rrggbb.");
  if (
    !Array.isArray(f.unidades) ||
    f.unidades.length !== 2 ||
    !f.unidades.every(
      (u) =>
        texto(u.nome, 16) &&
        [1, 2].includes(u.quartos) &&
        Number.isInteger(u.area) &&
        u.area >= 20 &&
        u.area <= 999,
    )
  )
    throw Error(
      "Inclua duas unidades com nome curto, 1 ou 2 quartos e área inteira de 20 a 999 m².",
    );
  if (f.foto !== "" && !/^[a-zA-Z0-9_-]+\.(jpg|webp|png)$/.test(f.foto))
    throw Error("A foto opcional deve ser um arquivo local, como fachada.jpg.");
  return f;
}
const geo = new T.BoxGeometry(),
  ball = new T.IcosahedronGeometry(1, 1),
  mats = new Map();
export const grupo = (p) => {
  const g = new T.Group();
  p.add(g);
  return g;
};
export function caixa(p, c, x, y, z, w, h, d, g = geo) {
  if (typeof c === "string") {
    if (!mats.has(c))
      mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.78 }));
    c = mats.get(c);
  }
  let a = new T.Mesh(g, c);
  a.receiveShadow = true;
  a.castShadow = !c.transparent;
  a.position.set(x, y, z);
  a.scale.set(w, h, d);
  p.add(a);
  return a;
}
const aco = "#202e33",
  gelo = "#e2ded0",
  verde = "#537d50";
function planta(p, x, y, z, r) {
  caixa(p, "#bea585", x, y + r * 0.4, z, r, r * 0.85, r);
  for (let i = 0; i < 5; i++)
    caixa(
      p,
      i % 2 ? verde : "#77935b",
      x + Math.cos(i * 1.26) * r * 0.46,
      y + r * 1.21,
      z + Math.sin(i * 1.26) * r * 0.43,
      r * 0.42,
      r * (0.6 + i * 0.1),
      r * 0.4,
      ball,
    ).rotation.z = Math.cos(i) * 0.55;
}
export function predio(p, f) {
  const torre = grupo(p),
    pisos = [],
    vidro = new T.MeshStandardMaterial({
      color: "#477080",
      metalness: 0.26,
      roughness: 0.24,
    }),
    luz = new T.MeshBasicMaterial({ color: "#ffe5a5" });
  const guarda = new T.MeshStandardMaterial({
    color: "#77969a",
    opacity: 0.32,
    transparent: true,
    depthWrite: false,
  });
  caixa(torre, aco, 0, 0.12, 0, 10.6, 0.24, 7.6);
  for (let j = 0; j < f.andares; j++) {
    const a = grupo(torre);
    pisos.push(a);
    caixa(a, gelo, 0, 0.15, 0, 10, 0.3, 7);
    caixa(a, aco, 0, 0.34, 0, 9.95, 0.09, 6.95);
    caixa(a, f.madeira, 0, 1.55, 0, 8.9, 2.4, 5.1);
    for (let s of [-1, 1]) {
      for (let i = -3; i <= 3; i++) {
        let x = i * 1.2;
        caixa(a, vidro, x, 1.54, s * 2.57, 1.14, 2.22, 0.08);
        caixa(a, aco, x + 0.59, 1.55, s * 2.62, 0.07, 2.37, 0.11);
      }
      for (let i = -1; i <= 1; i++)
        caixa(a, vidro, s * 4.47, 1.52, i * 1.51, 0.08, 2.18, 1.37);
      for (let i = 0; i < 9; i++)
        caixa(
          a,
          f.madeira,
          s * (3.01 + i * 0.145),
          1.55,
          2.97,
          0.082,
          2.36,
          0.37,
        );
      caixa(a, aco, s * 4.63, 1.52, 3.13, 0.14, 2.4, 0.15);
      guardaCorpo(a, s);
      if (j > 0) planta(a, s * 2.61, 0.4, 2.94, 0.34);
    }
    function guardaCorpo(a, s) {
      caixa(a, guarda, 0, 0.86, s * 3.4, 9.46, 0.98, 0.05);
      caixa(a, aco, 0, 1.37, s * 3.4, 9.5, 0.06, 0.07);
      caixa(a, guarda, s * 4.74, 0.86, 0, 0.05, 0.98, 6.8);
      caixa(a, aco, s * 4.74, 1.37, 0, 0.07, 0.06, 6.8);
      for (let k = -3; k <= 3; k++)
        caixa(a, aco, k * 1.5, 0.87, s * 3.4, 0.032, 0.98, 0.04);
    }
    caixa(a, luz, 0, 2.71, 2.92, 8.75, 0.045, 0.05);
  }
  const topo = grupo(torre);
  pisos.push(topo);
  caixa(topo, gelo, 0, 0.12, 0, 10.2, 0.24, 7.2);
  caixa(topo, aco, 0, 0.31, 0, 10.32, 0.14, 7.32);
  caixa(topo, "#658451", 0, 0.41, 0, 9.4, 0.07, 6.5);
  caixa(topo, vidro, -1.5, 1.13, -0.4, 4, 1.4, 3.1);
  caixa(topo, aco, -1.5, 1.9, -0.4, 4.42, 0.18, 3.55);
  for (let i = 0; i < 15; i++)
    caixa(topo, f.madeira, -3.45 + i * 0.19, 1.14, 1.22, 0.075, 1.39, 0.13);
  for (let i = 0; i < 5; i++) planta(topo, 3, 0.44, i - 2, 0.58);
  return { torre, pisos, vidro };
}
export function apartamento(p, q) {
  const a = grupo(p),
    madeira = "#cc9f71",
    branco = "#fff4de",
    tecido = "#537577",
    parede = "#e9e4d7";
  for (let i = 0; i < 32; i++)
    caixa(
      a,
      i % 3 ? madeira : "#d4ac80",
      0,
      0,
      (i - 15.5) * 0.4,
      8,
      0.25,
      0.395,
    );
  function muro(x, z, w, d) {
    caixa(a, parede, x, 0.62, z, w, 1.12, d);
    caixa(a, "#384a49", x, 1.19, z, w, 0.045, d);
  }
  for (const s of [-1, 1]) {
    muro(4 * s, 0, 0.17, 12.9);
    muro(0, s * 6.4, 8.15, 0.17);
    muro(2.6 * s, 0.6, 2.8, 0.17);
  }
  muro(0, 4, 0.17, 4.8);
  for (let s of [-1, 1]) {
    let x = 2 * s;
    if (s < 0 || q === 2) {
      caixa(a, "#e5d6be", x, 0.15, 4, 3.5, 0.04, 4.1);
      caixa(a, "#755849", x, 0.8, 5.98, 2.9, 1.35, 0.2);
      caixa(a, branco, x, 0.49, 4.25, 2.55, 0.62, 3.38);
      caixa(a, s < 0 ? tecido : "#cb784b", x, 0.84, 3.78, 2.6, 0.12, 2.46);
      caixa(a, "#f0daac", x, 0.92, 3.02, 2.61, 0.06, 0.55);
      for (let k of [-0.64, 0.64])
        caixa(a, "#f7eddd", x + k, 0.93, 5.4, 1.09, 0.24, 0.66);
    } else {
      caixa(a, "#845431", x, 0.58, 5.6, 3, 0.9, 1);
      caixa(a, aco, x, 0.48, 4.45, 0.88, 0.7, 0.8);
      for (let i = 0; i < 3; i++)
        caixa(a, branco, 3.52, 0.88, 1.55 + i * 0.85, 0.68, 1.5, 0.84);
      planta(a, 1, 0.15, 2, 0.63);
    }
  }
  caixa(a, "#eae0ce", -1.72, 0.165, -2.68, 3.85, 0.06, 4.1);
  caixa(a, tecido, -3.33, 0.57, -2.63, 0.97, 0.89, 3.86);
  for (let i = -1; i < 2; i++)
    caixa(a, "#99b6aa", -2.9, 0.5, -2.65 + i * 1.18, 0.98, 0.68, 1.13);
  caixa(a, "#98613b", -1.12, 0.42, -2.6, 0.8, 0.48, 1.83);
  caixa(a, branco, 2.12, 0.62, -2.35, 1.25, 0.22, 2.75);
  for (let x of [1.13, 3.1])
    for (let z of [-3, -1.65])
      caixa(a, "#895639", x, 0.39, z, 0.56, 0.58, 0.65);
  caixa(a, aco, 1.8, 0.63, -5.73, 4.14, 1, 1);
  caixa(a, branco, 1.8, 1.16, -5.73, 4.21, 0.08, 1.08);
  planta(a, -3, 0.14, -5.66, 0.7);
  planta(a, 2.1, 0.75, -2.3, 0.23);
  return a;
}

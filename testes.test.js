import { test } from "node:test";
import assert from "node:assert/strict";
import { validar, predio, apartamento } from "./modelo.js";
import { Scene } from "./vendor/three/three.module.js";
import fs from "node:fs";
const ficha = () => JSON.parse(fs.readFileSync("ficha.json"));
test("ficha fornecida", () => assert.doesNotThrow(() => validar(ficha())));
test("andares e cobertura", () => {
  for (const andares of [2, 3, 4, 5, 6])
    assert.equal(
      predio(new Scene(), validar({ ...ficha(), andares })).pisos.length,
      andares + 1,
    );
});
test("quarto extra muda a mobília", () =>
  assert.notEqual(
    ...[1, 2].map((n) => apartamento(new Scene(), n).children.length),
  ));
test("rejeita valores inválidos", () => {
  for (let bad of [
    { nome: "" },
    { andares: 1 },
    { andares: 7 },
    { madeira: "blue" },
    { foto: "../foto.jpg" },
    { unidades: [] },
  ])
    assert.throws(() => validar({ ...ficha(), ...bad }));
});
test("as duas unidades precisam ser válidas", () => {
  let f = ficha();
  f.unidades[1].quartos = 3;
  assert.throws(() => validar(f));
});

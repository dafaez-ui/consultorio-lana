import { test } from "node:test";
import assert from "node:assert/strict";
import {
  progresoInicial,
  validarProgreso,
  capituloDesbloqueado,
  completarCapitulo,
  otorgarMuelita,
  puedeAbrirCofre,
  siguienteCapitulo,
  VERSION_PROGRESO,
} from "../lib/lana/progreso-logica.ts";

test("solo el capítulo 1 está disponible al inicio", () => {
  const p = progresoInicial();
  assert.equal(capituloDesbloqueado(p, 1), true);
  for (let i = 2; i <= 12; i++) assert.equal(capituloDesbloqueado(p, i), false);
});

test("completar un capítulo desbloquea el siguiente y no duplica muelitas", () => {
  let p = progresoInicial();
  p = completarCapitulo(p, 1);
  p = completarCapitulo(p, 1);
  assert.deepEqual(p.muelitas, [1]);
  assert.deepEqual(p.completados, [1]);
  assert.equal(capituloDesbloqueado(p, 2), true);
  assert.equal(capituloDesbloqueado(p, 3), false);
});

test("no se puede completar un capítulo bloqueado", () => {
  const p = completarCapitulo(progresoInicial(), 5);
  assert.deepEqual(p.muelitas, []);
});

test("el capítulo 12 se habilita con 11 muelitas y exige registrar la 12.ª", () => {
  let p = progresoInicial();
  for (let i = 1; i <= 10; i++) p = completarCapitulo(p, i);
  assert.equal(capituloDesbloqueado(p, 12), false);
  p = completarCapitulo(p, 11);
  assert.equal(capituloDesbloqueado(p, 12), true);
  assert.equal(puedeAbrirCofre(p), false);
  const sinRegistrar = completarCapitulo(p, 12);
  assert.equal(sinRegistrar.completados.includes(12), false);
  p = otorgarMuelita(p, 12);
  assert.equal(puedeAbrirCofre(p), true);
  p = completarCapitulo(p, 12);
  assert.equal(p.completados.length, 12);
  assert.equal(siguienteCapitulo(p), null);
});

test("datos corruptos o de otra versión vuelven al estado inicial", () => {
  assert.deepEqual(validarProgreso(null), progresoInicial());
  assert.deepEqual(validarProgreso({ version: 99 }), progresoInicial());
  const p = validarProgreso({ version: 1, muelitas: [1, 1, 99, "x", 3], nombre: 5, prefs: { volumen: 7 } });
  assert.deepEqual(p.muelitas, [1, 3]);
  assert.equal(p.nombre, "");
  assert.equal(p.prefs.volumen, progresoInicial().prefs.volumen);
  assert.equal(p.prefs.sonido, false);
});

test("la guía del mapa empieza sin ver y se conserva al validar", () => {
  assert.equal(progresoInicial().guiaMapaVista, false);
  assert.equal(validarProgreso({ version: VERSION_PROGRESO, guiaMapaVista: true }).guiaMapaVista, true);
  assert.equal(validarProgreso({ version: VERSION_PROGRESO }).guiaMapaVista, false);
});

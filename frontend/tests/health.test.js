import test from "node:test";
import assert from "node:assert/strict";
import { statusDoPrazo, acompanhamentosAtuais } from "../src/utils/health.js";
import { listarAlertas } from "../src/utils/alerts.js";
const base = { gatoId: "g", criadoEm: "2026-01-01", titulo: "Atendimento" };
test("avisa cinco dias antes e no dia, mas não seis dias antes", () => {
  for (const tipo of ["consulta", "vacina", "vermifugo", "exame", "procedimento"]) {
    const r={...base, tipo, data:"2026-12-10"};
    assert.equal(statusDoPrazo(r,"2026-12-04"),"em_dia");
    assert.equal(statusDoPrazo(r,"2026-12-05"),"a_vencer");
    assert.equal(statusDoPrazo(r,"2026-12-10"),"a_vencer");
    assert.equal(statusDoPrazo(r,"2026-12-11"),"sem_previsao");
  }
});
test("consulta passada não fica vencida; próxima dose mantém alerta vencido", () => {
  const registros=[{...base,id:"1",tipo:"consulta",data:"2026-12-01"},
    {...base,id:"2",tipo:"vacina",data:"2026-11-01",proximaData:"2026-12-01"}];
  const lista=listarAlertas([{id:"g",nome:"Luna"}],registros,"2026-12-10");
  assert.equal(lista.length,1);assert.equal(lista[0].id,"2");assert.equal(lista[0].status,"vencido");
});
test("registro futuro não oculta a última dose e data exibida é a do cuidado", () => {
  const registros=[{...base,id:"1",tipo:"vacina",data:"2026-11-01",proximaData:"2026-12-10"},
    {...base,id:"2",tipo:"vacina",data:"2026-12-12",proximaData:"2027-12-12"},
    {...base,id:"3",tipo:"exame",data:"2026-12-11"}];
  assert.equal(acompanhamentosAtuais(registros,"2026-12-10").length,3);
  const lista=listarAlertas([{id:"g",nome:"Luna"}],registros,"2026-12-10");
  assert.deepEqual(lista.map(r=>r.proximaData),["2026-12-10","2026-12-11","2026-12-12"]);
  assert.equal(listarAlertas([{id:"outro"}],registros,"2026-12-10").length,0);
});

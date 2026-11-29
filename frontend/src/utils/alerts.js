import {
  acompanhamentosAtuais,
  statusDoPrazo,
  dataDoPrazo,
  dataHoje,
} from "./health.js";

export function listarAlertas(gatos, registros, hoje = dataHoje()) {
  return gatos
    .flatMap((gato) => {
      const registrosDoGato = registros.filter(
        (registro) => registro.gatoId === gato.id
      );

      return acompanhamentosAtuais(registrosDoGato, hoje)
        .map((registro) => ({
          ...registro,
          nomeGato: gato.nome,
          proximaData: dataDoPrazo(registro, hoje),
          status: statusDoPrazo(registro, hoje),
        }))
        .filter((registro) =>
          ["vencido", "a_vencer"].includes(registro.status)
        );
    })
    .sort((a, b) => a.proximaData.localeCompare(b.proximaData));
}
/**
 * Simulador de economia solar da ARN (regra com ECR, 2027).
 * Cálculo definido pelo engenheiro responsável e conferido contra o simulador interno
 * "Simulador de Economia Solar ECR". Para atualizar preços e premissas, altere só o objeto PREMISSAS.
 */

export type TipoInstalacao = "Residencia" | "Comercio" | "Rural";
export type Ligacao = "Mono" | "Tri";
export type UsoEnergia = "Noite" | "DiaNoite" | "Dia";

export const PREMISSAS = {
  iluminacaoPublica: 30, // R$/mês fixo na conta
  tarifa: 1.2, // R$/kWh
  reajusteAnual: 0.07,
  sobredimensionamento: 0.1, // geração necessária = consumo + 10%
  painelW: 620,
  painelLarguraM: 1.134,
  painelAlturaM: 2.384,
  geracaoPorPainel: 77.5, // kWh/mês por painel
  /** Parte da geração consumida na hora (não passa pela rede), conforme o hábito de uso */
  simultaneidade: { Noite: 0.2, DiaNoite: 0.3, Dia: 0.5 } as Record<UsoEnergia, number>,
  /** Fio B integral (R$/kWh) e percentual pago a cada ano a partir de 2027 */
  fioBIntegral: 0.30228,
  fioBPctPorAno: [0.75, 0.9, 1, 1, 1, 1, 1, 1, 1, 1],
  /** ECR = (TUSD+TE SCEE − Fio B pago) × fator, por kWh compensado */
  tusdTeScee: 0.65739,
  fatorECR: 0.529, // aprovado pela ANEEL em 15/12/2026
  /** Ligação suposta quando o cliente não sabe: [conta máxima, ligação] */
  suposicao: {
    Residencia: [[1500, "Mono"], [1e12, "Tri"]],
    Comercio: [[1950, "Mono"], [1e12, "Tri"]],
    Rural: [[1e12, "Mono"]],
  } as Record<TipoInstalacao, [number, Ligacao][]>,
  taxaMinimaKwh: { Mono: 30, Tri: 100 } as Record<Ligacao, number>,
  /** Curva de preço R$/Wp em função da potência */
  curva: { a: 2.37920772, b: -1.75411846, c: 15.93407748, piso: 2.33 },
  wpManual: { 4: 3.85 } as Record<number, number>,
  ajustePrecoPct: 0,
  anos: 10,
};

export type Premissas = typeof PREMISSAS;

export const FATURA = { min: 350, max: 5000, step: 50, inicial: 500 } as const;

const round2 = (v: number) => Math.round(v * 100) / 100;

/** Preço por Wp: valor manual para kits específicos ou curva a + b/kWp + c/kWp², com piso. */
export function precoWp(paineis: number, kwp: number, P: Premissas = PREMISSAS) {
  const fator = 1 + P.ajustePrecoPct / 100;
  const manual = P.wpManual[paineis];
  let v: number;
  if (manual != null) {
    v = manual;
  } else {
    const { a, b, c, piso } = P.curva;
    const kmin = b < 0 ? (-2 * c) / b : Infinity; // ponto mínimo da curva
    v = kwp <= kmin ? round2(Math.max(a + b / kwp + c / (kwp * kwp), piso)) : piso;
  }
  return round2(v * fator);
}

export function ligacaoSuposta(fatura: number, tipo: TipoInstalacao, P: Premissas = PREMISSAS): Ligacao {
  return P.suposicao[tipo].find(([max]) => fatura <= max)?.[1] ?? "Tri";
}

export type Simulacao = ReturnType<typeof simular>;

export function simular(
  fatura: number,
  tipo: TipoInstalacao,
  ligacaoInformada: Ligacao | null,
  uso: UsoEnergia = "DiaNoite",
  P: Premissas = PREMISSAS,
) {
  const consumo = (fatura - P.iluminacaoPublica) / P.tarifa; // kWh/mês
  const geracaoNecessaria = consumo * (1 + P.sobredimensionamento);
  // toFixed evita que erro de ponto flutuante (ex.: 6.0000001) adicione um painel a mais
  const paineis = Math.ceil(+(geracaoNecessaria / P.geracaoPorPainel).toFixed(6));
  const kwp = (paineis * P.painelW) / 1000;
  const wp = precoWp(paineis, kwp, P);
  const valorProjeto = kwp * 1000 * wp;

  const ligacao = ligacaoInformada ?? ligacaoSuposta(fatura, tipo, P);
  const kwhMin = P.taxaMinimaKwh[ligacao];
  const simultaneidade = P.simultaneidade[uso];
  const compensado = geracaoNecessaria * (1 - simultaneidade); // kWh/mês que passam pela rede

  let acumulado = 0;
  let retornoAnos: number | null = null;
  let ano1 = { fioB: 0, ecr: 0, conta: 0, economia: 0 };

  for (let n = 0; n < P.anos; n++) {
    const f = (1 + P.reajusteAnual) ** n;
    const tarifa = P.tarifa * f;
    const fioBPagoKwh = P.fioBIntegral * P.fioBPctPorAno[n] * f;
    const ecrKwh = (P.tusdTeScee * f - fioBPagoKwh) * P.fatorECR;
    const fioB = compensado * fioBPagoKwh;
    const ecr = compensado * ecrKwh;
    const conta = Math.max(fioB, kwhMin * tarifa) + ecr + P.iluminacaoPublica;
    const economiaAno = 12 * (consumo * tarifa + P.iluminacaoPublica - conta);
    if (n === 0) ano1 = { fioB: Math.max(fioB, kwhMin * tarifa), ecr, conta, economia: economiaAno };
    const antes = acumulado;
    acumulado += economiaAno;
    if (retornoAnos === null && acumulado >= valorProjeto) retornoAnos = n + (valorProjeto - antes) / economiaAno;
  }

  return {
    fatura, tipo, uso, ligacao, ligacaoInformada: ligacaoInformada !== null, simultaneidade,
    consumo, paineis, kwp, wp, valorProjeto,
    geracao: paineis * P.geracaoPorPainel,
    areaM2: paineis * P.painelLarguraM * P.painelAlturaM,
    fioB: ano1.fioB, // maior entre Fio B e taxa mínima, no 1º ano
    ecr: ano1.ecr,
    iluminacaoPublica: P.iluminacaoPublica,
    contaComSolar: ano1.conta,
    economia1Ano: ano1.economia,
    retornoAnos,
    economiaLiquida: acumulado - valorProjeto,
  };
}

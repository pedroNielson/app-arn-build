"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Lock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/site";
import {
  FATURA,
  PREMISSAS,
  simular,
  type Ligacao,
  type Simulacao,
  type TipoInstalacao,
  type UsoEnergia,
} from "@/lib/simulator";
import { brl, cn } from "@/lib/utils";

const TIPOS: Record<TipoInstalacao, { label: string; nome: string }> = {
  Residencia: { label: "Residência", nome: "residência" },
  Comercio: { label: "Comércio", nome: "comércio" },
  Rural: { label: "Rural", nome: "propriedade rural" },
};
const LIGACOES: { value: Ligacao | null; label: string }[] = [
  { value: "Mono", label: "Monofásica" },
  { value: "Tri", label: "Trifásica" },
  { value: null, label: "Não sei" },
];
const NOME_LIGACAO: Record<Ligacao, string> = { Mono: "monofásica", Tri: "trifásica" };
const USOS: { value: UsoEnergia; label: string }[] = [
  { value: "Noite", label: "Mais à noite" },
  { value: "DiaNoite", label: "Dia e noite" },
  { value: "Dia", label: "Mais de dia" },
];
const NOME_USO = Object.fromEntries(USOS.map((u) => [u.value, u.label.toLowerCase()])) as Record<UsoEnergia, string>;

const num = (n: number, d = 0) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });

/** Resumo enviado no WhatsApp: sem conta com solar, retorno nem valor do projeto. */
function mensagemWhatsApp(s: Simulacao) {
  const ligacao = s.ligacaoInformada ? NOME_LIGACAO[s.ligacao] : "não sei";
  return [
    "Olá! Fiz a simulação no site da ARN e quero saber os valores do meu projeto.",
    "",
    `• Conta de luz: ${brl(s.fatura)}/mês`,
    `• Instalação: ${TIPOS[s.tipo].label}`,
    `• Ligação: ${ligacao}`,
    `• Uso de energia: ${NOME_USO[s.uso]}`,
    `• Sistema estimado: ${num(s.kwp, 2)} kWp`,
    `• Geração média: ${num(s.geracao)} kWh/mês`,
    `• Economia no 1º ano: ${brl(s.economia1Ano)}`,
  ].join("\n");
}

/** Valor reservado para o atendimento: cadeado + máscara. */
function Locked({ mask, className }: { mask: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap", className)}>
      <Lock className="size-[0.85em] shrink-0 opacity-70" aria-hidden />
      <span aria-hidden>{mask}</span>
      <span className="sr-only">valor informado no atendimento</span>
    </span>
  );
}

function Segmented<T>({ legend, options, value, onChange }: {
  legend: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-slate-600">{legend}</legend>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {options.map((o) => (
          <button
            key={o.label}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-lg border px-1.5 py-2.5 text-[13px] font-medium leading-tight transition-colors sm:px-3 sm:text-sm",
              value === o.value ? "border-navy-900 bg-navy-900 text-white" : "border-slate-300 bg-white hover:border-brand",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function SavingsCalculator() {
  const [fatura, setFatura] = useState<number>(FATURA.inicial);
  const [tipo, setTipo] = useState<TipoInstalacao>("Residencia");
  const [ligacao, setLigacao] = useState<Ligacao | null>(null);
  const [uso, setUso] = useState<UsoEnergia>("DiaNoite");
  const s = useMemo(() => simular(fatura, tipo, ligacao, uso), [fatura, tipo, ligacao, uso]);

  // O cálculo completo segue disponível para Google Analytics / Meta Pixel:
  // document.addEventListener("arn-simulacao", (e) => e.detail)
  useEffect(() => {
    document.dispatchEvent(new CustomEvent("arn-simulacao", { detail: s }));
  }, [s]);

  return (
    <div data-hide-fab className="relative isolate overflow-hidden rounded-3xl bg-white p-5 text-slate-900 shadow-2xl sm:p-8 md:p-10">
      {/* Marca-d'água */}
      <Image
        src="/images/logo.png"
        alt=""
        aria-hidden
        width={600}
        height={417}
        className="pointer-events-none absolute -right-10 -bottom-6 -z-10 w-72 opacity-[0.06] select-none"
      />

      <h2 className="font-display text-xl font-black md:text-2xl">Simule sua economia</h2>

      <div className="mt-6 grid gap-5">
        <Segmented
          legend="Tipo de instalação"
          value={tipo}
          onChange={setTipo}
          options={(Object.keys(TIPOS) as TipoInstalacao[]).map((t) => ({ value: t, label: TIPOS[t].label }))}
        />
        <div>
          <Segmented legend="Tipo de ligação do seu padrão de energia" value={ligacao} onChange={setLigacao} options={LIGACOES} />
          {!s.ligacaoInformada && (
            <p className="mt-2 text-xs text-slate-500">
              Sem essa informação, consideramos ligação {NOME_LIGACAO[s.ligacao]} para {TIPOS[tipo].nome} com essa conta.
            </p>
          )}
        </div>
        <div>
          <Segmented legend="Quando você mais usa energia?" value={uso} onChange={setUso} options={USOS} />
          <p className="mt-2 text-xs text-slate-500">Quanto mais você usa durante o dia, maior a economia.</p>
        </div>
      </div>

      <div className="mt-7">
        <label htmlFor="fatura" className="text-sm font-medium text-slate-600">Quanto você paga de luz por mês?</label>
        <p className="mt-1 font-display text-4xl font-black tabular-nums md:text-5xl" aria-live="polite">{brl(fatura)}</p>
        <input
          id="fatura"
          type="range"
          min={FATURA.min}
          max={FATURA.max}
          step={FATURA.step}
          value={fatura}
          onChange={(e) => setFatura(+e.target.value)}
          className="mt-4 w-full"
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>{brl(FATURA.min)}</span>
          <span>{brl(FATURA.max)}</span>
        </div>
      </div>

      {/* Comparativo da conta */}
      <div className="mt-7 grid gap-3 text-sm" aria-label="Comparativo da conta mensal">
        <div className="grid grid-cols-[7.5rem_1fr_auto] items-center gap-3 sm:grid-cols-[8.5rem_1fr_auto]">
          <span className="text-slate-600">Hoje</span>
          <span className="h-3 rounded-full bg-slate-400" />
          <span className="w-20 text-right font-semibold tabular-nums">{brl(fatura)}</span>
        </div>
        <div className="grid grid-cols-[7.5rem_1fr_auto] items-center gap-3 sm:grid-cols-[8.5rem_1fr_auto]">
          <span className="text-slate-600">Com energia solar</span>
          {/* Barra listrada: não revela a proporção da conta */}
          <span className="h-3 rounded-full bg-[repeating-linear-gradient(135deg,var(--color-brand)_0_6px,transparent_6px_12px)] opacity-30" />
          <Locked mask="R$ XXX" className="w-20 justify-end font-semibold text-slate-700" />
        </div>
        <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
          <span>Conta com solar =</span>
          <span>Fio B <Locked mask="R$ XX" className="font-semibold text-slate-700" /></span>
          <span>+ ECR <Locked mask="R$ XX" className="font-semibold text-slate-700" /></span>
          <span>+ Iluminação pública <strong className="text-slate-700">{brl(PREMISSAS.iluminacaoPublica)}</strong></span>
        </p>
      </div>

      {/* Destaques */}
      <dl className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        <div className="rounded-xl bg-navy-900 px-2 py-4 text-center text-white sm:p-4">
          <dd className="font-display text-sm font-bold text-brand tabular-nums sm:text-lg md:text-xl">{brl(s.economia1Ano)}</dd>
          <dt className="mt-1 text-[11px] leading-tight text-white/70 sm:text-xs">economia no 1º ano</dt>
        </div>
        <div className="rounded-xl bg-navy-900 px-2 py-4 text-center text-white sm:p-4">
          <dd className="font-display text-sm font-bold text-brand sm:text-lg md:text-xl"><Locked mask="XX anos" /></dd>
          <dt className="mt-1 text-[11px] leading-tight text-white/70 sm:text-xs">retorno do investimento</dt>
        </div>
        <div className="rounded-xl bg-navy-900 px-2 py-4 text-center text-white sm:p-4">
          <dd className="font-display text-sm font-bold text-brand tabular-nums sm:text-lg md:text-xl">{brl(s.economiaLiquida)}</dd>
          <dt className="mt-1 text-[11px] leading-tight text-white/70 sm:text-xs">economia líquida em {PREMISSAS.anos} anos</dt>
        </div>
      </dl>

      {/* Sistema estimado */}
      <div className="mt-4 rounded-xl bg-slate-100 p-4">
        <p className="text-sm font-semibold">Sistema estimado</p>
        <dl className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div><dd className="font-bold tabular-nums">{num(s.kwp, 2)} kWp</dd><dt className="text-xs text-slate-500">potência do sistema</dt></div>
          <div><dd className="font-bold"><Locked mask="XX" /></dd><dt className="text-xs text-slate-500">painéis de {PREMISSAS.painelW} W</dt></div>
          <div><dd className="font-bold"><Locked mask="XX m²" /></dd><dt className="text-xs text-slate-500">área de telhado</dt></div>
          <div><dd className="font-bold tabular-nums">{num(s.geracao)} kWh</dd><dt className="text-xs text-slate-500">geração média por mês</dt></div>
          <div><dd className="font-bold"><Locked mask="R$ XX.XXX" /></dd><dt className="text-xs text-slate-500">valor estimado do projeto</dt></div>
        </dl>
      </div>

      <p className="mt-6 text-center text-sm font-medium text-slate-700">Para saber os valores do seu projeto, clique aqui:</p>
      <Button
        href={whatsappUrl(mensagemWhatsApp(s))}
        target="_blank"
        rel="noreferrer"
        className="mt-3 h-auto w-full py-3.5 sm:text-lg"
      >
        <MessageCircle className="size-5 shrink-0" aria-hidden /> Ver os valores do meu projeto
      </Button>
      <p className="mt-3 text-center text-xs text-slate-500">
        Valores aproximados. O orçamento final depende da análise da sua conta, do seu telhado e da visita técnica.
      </p>
    </div>
  );
}

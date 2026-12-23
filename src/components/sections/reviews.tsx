import { ArrowUpRight, Quote, Star } from "lucide-react";
import { googleReviews } from "@/lib/site";

function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-amber-400" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className={`${className} fill-current`} />)}
    </span>
  );
}

const CARD = "relative flex w-[19rem] shrink-0 flex-col rounded-2xl p-6 md:w-[22rem]";

/**
 * Avaliações reais do Google numa faixa que passa sozinha (pausa com o mouse ou o foco do teclado),
 * no mesmo estilo da faixa de clientes. Para incluir avaliações, edite `googleReviews` em src/lib/site.ts.
 */
export function Reviews() {
  const { url, rating, count, items } = googleReviews;
  const nota = rating.toLocaleString("pt-BR", { minimumFractionDigits: 1 });

  // Uma volta da faixa: as avaliações + o convite para avaliar. Só a primeira cópia é lida e recebe foco.
  const volta = (copia: number) => (
    <ul key={copia} aria-hidden={copia > 0 || undefined} className="flex gap-6 pr-6">
      {items.map((r) => (
        <li key={r.name} className={`${CARD} bg-white shadow-sm ring-1 ring-slate-200`}>
          <Quote className="absolute right-5 top-5 size-8 text-brand/20" aria-hidden />
          <Stars />
          <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-slate-800">“{r.text}”</blockquote>
          <p className="mt-5 font-semibold">{r.name}</p>
          <p className="text-sm text-slate-500">Avaliação no Google</p>
        </li>
      ))}
      <li className={`${CARD} justify-between bg-navy-900 text-white`}>
        <div>
          <Stars className="size-5" />
          <p className="mt-4 font-display text-xl font-black leading-snug">Já é cliente da ARN?</p>
          <p className="mt-2 text-white/75">Conte como foi a sua experiência. Sua avaliação ajuda outras pessoas a decidir.</p>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          tabIndex={copia > 0 ? -1 : undefined}
          className="mt-6 inline-flex items-center gap-1 font-semibold text-brand hover:underline"
        >
          Avaliar no Google <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </li>
    </ul>
  );

  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-titulo" className="bg-paper pt-10 pb-20 text-slate-900">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="avaliacoes-titulo" className="font-display text-3xl font-black md:text-4xl">O que dizem nossos clientes</h2>
            <p className="mt-3 text-slate-600">Avaliações reais de quem já tem energia solar com a ARN.</p>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Nota ${nota} de 5 no Google, ${count} avaliações. Ver no Google`}
            className="group flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md hover:ring-brand"
          >
            <span className="font-display text-3xl font-black tabular-nums">{nota}</span>
            <span>
              <Stars />
              <span className="mt-1 flex items-center gap-1 text-sm text-slate-600 group-hover:text-brand">
                {count} avaliações no Google
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </span>
          </a>
        </div>
      </div>

      {/* 4 cópias para o laço ficar contínuo em telas largas (a animação anda 50%). Sentido invertido em relação à faixa de clientes. */}
      <div className="mt-10 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto">
        <div className="flex w-max animate-marquee [animation-direction:reverse] [animation-duration:95s] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
          {[0, 1, 2, 3].map(volta)}
        </div>
      </div>
    </section>
  );
}

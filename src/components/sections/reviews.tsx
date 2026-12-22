import { ArrowUpRight, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { googleReviews } from "@/lib/site";

function Stars({ className }: { className?: string }) {
  return (
    <span className={`flex gap-0.5 text-amber-400 ${className ?? ""}`} aria-hidden>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-current" />)}
    </span>
  );
}

export function Reviews() {
  const { url, rating, count, items } = googleReviews;
  const nota = rating.toLocaleString("pt-BR", { minimumFractionDigits: 1 });

  return (
    <section id="avaliacoes" className="bg-paper pt-10 pb-20 text-slate-900">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-black md:text-4xl">O que dizem nossos clientes</h2>
            <p className="mt-3 text-slate-600">Avaliações reais de quem já tem energia solar com a ARN.</p>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm ring-2 ring-brand/70 transition-shadow hover:shadow-md"
          >
            <span className="font-display text-3xl font-black">{nota}</span>
            <span>
              <Stars />
              <span className="mt-1 flex items-center gap-1 text-sm text-slate-600 group-hover:text-brand">
                {count} avaliações no Google
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </span>
          </a>
        </div>

        <Reveal as="ul" className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((r) => (
            <li key={r.name} data-reveal className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-start justify-between">
                <Stars />
                <Quote className="size-7 text-brand/25" aria-hidden />
              </div>
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-slate-800">“{r.text}”</blockquote>
              <p className="mt-6 font-semibold">{r.name}</p>
              <p className="text-sm text-slate-500">Avaliação no Google</p>
            </li>
          ))}
        </Reveal>

        <p className="mt-8 text-center">
          <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-navy-900 underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
            Ver todas as avaliações no Google
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </p>
      </div>
    </section>
  );
}

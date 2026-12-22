import Image from "next/image";
import { ArrowRight, BatteryCharging } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SavingsCalculator } from "@/components/sections/savings-calculator";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-14 lg:min-h-[calc(100svh-5rem)] lg:py-20">
      <Image
        src="/images/hero.webp"
        alt="Usina de painéis solares vista de cima"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/90 via-navy-950/40 to-navy-900/70" />
      <Reveal
        stagger={0.15}
        className="mx-auto grid w-full max-w-6xl items-start gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr]"
      >
        <div className="lg:pt-10">
          <h1
            data-reveal
            className="text-balance font-display text-4xl font-black leading-[1.1] text-white md:text-5xl"
          >
            Economize até 80% na sua conta de luz
          </h1>
          <p data-reveal className="mt-6 max-w-md text-lg text-white/75">
            Transforme a luz do sol em economia para sua casa ou empresa.
            Cuidamos de tudo, do projeto à instalação e homologação.
          </p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <Button href="#orcamento" size="lg">
              Pedir orçamento gratuito
            </Button>
            <Button href="#projetos" size="lg" variant="outline">
              Ver projetos
            </Button>
          </div>

          <a
            data-reveal
            href="#servico-hibrido"
            className="group mt-10 hidden max-w-md gap-4 rounded-2xl border border-white/15 bg-navy-950/60 p-5 backdrop-blur-sm transition-colors hover:border-brand/60 lg:flex"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
              <BatteryCharging aria-hidden />
            </span>
            <span>
              <span className="block font-semibold text-white">
                Conheça também as soluções de armazenamento de energia
              </span>
              <span className="mt-1 block text-sm text-white/70">
                Sistemas híbridos com baterias: energia garantida mesmo quando a
                rede cai e mais aproveitamento da sua geração.
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Saiba mais
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </span>
          </a>
        </div>

        <div data-reveal>
          <SavingsCalculator />
        </div>
      </Reveal>
    </section>
  );
}

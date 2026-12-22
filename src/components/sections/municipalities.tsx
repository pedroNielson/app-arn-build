import Image from "next/image";
import { Scale } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { municipalPlaces, municipalSteps, whatsappUrl } from "@/lib/site";

export function Municipalities() {
  return (
    <section id="municipios" className="bg-navy-900 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm font-semibold text-brand">Setor público</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-black text-white md:text-4xl">
            Engenharia do proprietário para prefeituras
          </h2>
          <p className="mt-4 max-w-xl text-white/75">
            Somos a equipe técnica da prefeitura em todo o processo. Planejamos, especificamos e fiscalizamos para que o
            município contrate certo, pague o justo e receba uma obra que funciona.
          </p>
          <Reveal as="ol" className="mt-8 grid gap-3 sm:grid-cols-2">
            {municipalSteps.map((s, i) => (
              <li key={s.title} data-reveal className="flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 sm:items-start sm:py-4">
                <span className="font-display text-xl font-black leading-none text-brand">{i + 1}</span>
                <div>
                  <h3 className="font-semibold leading-snug text-white">{s.title}</h3>
                  {/* No celular só o título, para a lista não ficar longa */}
                  <p className="mt-1 hidden text-sm text-white/60 sm:block">{s.desc}</p>
                </div>
              </li>
            ))}
          </Reveal>
          <p className="mt-6 text-sm text-white/70">
            Também atuamos como engenharia do proprietário para empresas e investidores de usinas.
          </p>
        </div>

        <aside className="self-start rounded-2xl border border-white/10 bg-navy-800 p-7">
          <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl">
            <Image src="/images/municipios.webp" alt="Telhado de escola com painéis solares" fill sizes="(min-width:1024px) 440px, 100vw" className="object-cover" />
          </div>
          <div className="rounded-lg border border-brand/30 bg-brand/10 p-4 text-sm text-white/85">
            <p className="flex items-center gap-2 font-semibold text-brand"><Scale className="size-4" aria-hidden />Base legal</p>
            <ul className="mt-2 grid gap-1">
              <li><strong className="text-white">Lei 14.300/2022:</strong> marco legal da geração distribuída.</li>
              <li><strong className="text-white">Lei 14.133/2021:</strong> nova lei de licitações e contratos.</li>
            </ul>
          </div>
          <h3 className="mt-6 font-semibold text-white">Locais que podem ser atendidos</h3>
          <ul className="mt-3 grid gap-2 text-white/75">
            {municipalPlaces.map((e) => (
              <li key={e} className="flex items-center gap-3"><span className="size-1.5 shrink-0 rounded-full bg-brand" />{e}</li>
            ))}
          </ul>
          <Button href={whatsappUrl("Olá! Sou gestor municipal e gostaria de falar com um especialista.")} target="_blank" rel="noreferrer" className="mt-8 w-full">
            Falar com especialista
          </Button>
        </aside>
      </div>
    </section>
  );
}

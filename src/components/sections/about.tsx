import Image from "next/image";
import { MessagesSquare, Ruler, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { aboutPillars } from "@/lib/site";

const ICONS = { MessagesSquare, Ruler, ShieldCheck } as const;

export function About() {
  return (
    <section id="sobre" className="bg-navy-900 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-brand">Sobre nós</p>
            <h2 className="mt-2 font-display text-3xl font-black text-white md:text-4xl">Engenharia que gera resultado</h2>
            {/* Justificado só no computador: no celular o texto justificado abre buracos entre as palavras */}
            <div className="mt-6 grid gap-4 text-white/75 lg:text-justify lg:hyphens-auto" lang="pt-BR">
              <p>
                A ARN nasceu em 2019, fundada pelo engenheiro Ariel Rodrigues Nielson, com experiência em fabricantes do
                setor de energia, na representação de fabricantes de outros segmentos e na gestão de empresas
                integradoras. Essa vivência mostrou a oportunidade de criar uma empresa que unisse conhecimento técnico e
                experiência comercial, garantindo uma boa experiência ao cliente.
              </p>
              <p>
                Desde 2021, nosso foco é geração de energia. Acompanhamos de perto todas as mudanças do setor de geração
                distribuída, sempre fiéis aos nossos pilares: atendimento consultivo, qualidade em cada projeto e os
                melhores equipamentos do mercado.
              </p>
              <p>
                Com a evolução do mercado, a ARN Soluções Energéticas vem ampliando sua atuação e hoje também desenvolve
                projetos de armazenamento de energia, projeto e execução de redes aéreas e subterrâneas, projetos de
                subestações, além de consultoria técnica para projetos de geração distribuída e engenharia do
                proprietário.
              </p>
            </div>
          </div>
          {/* TODO (ARN): trocar por foto real do Ariel em obra (mesmo arquivo /images/about.webp, formato quadrado) */}
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image src="/images/about.webp" alt="Engenheiro da ARN conferindo painéis solares" fill sizes="(min-width:768px) 560px, 100vw" className="object-cover object-[30%_50%]" />
          </div>
        </div>

        <Reveal as="ul" className="mt-16 grid gap-5 md:grid-cols-3">
          {aboutPillars.map((p) => {
            const Icon = ICONS[p.icon];
            return (
              <li key={p.title} data-reveal className="rounded-2xl border border-white/10 bg-navy-800 p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-brand/15 text-brand">
                  <Icon aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{p.desc}</p>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

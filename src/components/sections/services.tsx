import { BatteryCharging, ClipboardCheck, Factory, Gauge, UtilityPole, Wheat, Wrench, Zap } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { serviceGroups, type ServiceIcon } from "@/lib/site";
import { cn } from "@/lib/utils";

// Importação explícita: `import * as Icons` levaria a biblioteca inteira de ícones para o navegador.
const ICONS: Record<ServiceIcon, typeof Zap> = { Zap, BatteryCharging, Wheat, Wrench, UtilityPole, Factory, ClipboardCheck, Gauge };

export function Services() {
  return (
    <section id="servicos" className="bg-brand pb-20 pt-4">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-3xl text-balance font-display text-3xl font-black text-white md:text-4xl">
          Soluções completas em energia e engenharia elétrica
        </h2>
        <p className="mt-4 max-w-2xl text-white/90">
          Do painel fotovoltaico à subestação de energia: projeto, aprovação junto à concessionária e execução de projetos.
        </p>

        {serviceGroups.map((g) => (
          <div key={g.id} id={g.id} className="mt-14">
            <h3 className="font-display text-xl font-bold text-white md:text-2xl">{g.title}</h3>
            <Reveal className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {g.items.map((s) => {
                const Icon = ICONS[s.icon];
                return (
                  <article
                    key={s.id}
                    id={s.id}
                    data-reveal
                    className={cn(
                      "flex scroll-mt-28 flex-col rounded-2xl p-6 transition-[translate,box-shadow] duration-300",
                      "shadow-[0_24px_48px_-12px_rgba(6,11,32,0.6)] hover:-translate-y-1.5 hover:shadow-[0_32px_60px_-12px_rgba(6,11,32,0.7)]",
                      s.featured ? "bg-white text-navy-900" : "bg-navy-900 text-white",
                    )}
                  >
                    <Icon className="text-brand" aria-hidden />
                    <h4 className="mt-5 text-lg font-bold leading-snug">{s.title}</h4>
                    <p className={cn("mt-3 flex-1 text-sm leading-relaxed", s.featured ? "text-slate-600" : "text-white/70")}>{s.desc}</p>
                    <p className={cn("mt-5 text-sm font-semibold", s.featured ? "text-brand-dark" : "text-brand")}>{s.tag}</p>
                  </article>
                );
              })}
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

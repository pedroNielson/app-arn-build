import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { segments } from "@/lib/site";

export function Segments() {
  return (
    <section aria-labelledby="segmentos" className="bg-paper py-20 text-slate-900">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="segmentos" className="font-display text-3xl font-black md:text-4xl">Energia solar para cada perfil</h2>
        <Reveal as="ul" className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {segments.map((s) => (
            <li key={s.title} data-reveal className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-lg transition-[scale] duration-500 ease-out hover:z-10 hover:scale-[1.06]">
              <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 280px, 50vw"
                className="object-cover brightness-[.6] transition-[filter,scale] duration-700 group-hover:scale-110 group-hover:brightness-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                <h3 className="font-display text-sm font-bold text-white sm:text-lg">{s.title}</h3>
                <p className="mt-1 text-xs leading-snug text-white/80 sm:text-sm">{s.desc}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

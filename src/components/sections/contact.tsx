import { Mail, MapPin, MessageCircle } from "lucide-react";
import { site, whatsappLabel, whatsappUrl } from "@/lib/site";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15287.227644977347!2d-49.2583664!3d-16.6865431!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x55f218e46637c67%3A0xf7bf0cff8903b689!2zQVJOIFNvbHXDp8O1ZXMgRW5lcmfDqXRpY2Fz!5e0!3m2!1sen!2sbr!4v1686465868582!5m2!1sen!2sbr";

export function Contact() {
  const items = [
    { icon: MapPin, title: "Endereço", label: site.address, href: undefined },
    { icon: Mail, title: "E-mail", label: site.email, href: `mailto:${site.email}` },
    { icon: MessageCircle, title: "WhatsApp", label: whatsappLabel, href: whatsappUrl() },
  ];
  return (
    <section id="contato" className="bg-paper text-slate-900">
      {/* Emenda: azul do formulário → fundo claro */}
      <div aria-hidden className="h-24 bg-gradient-to-b from-navy-950 to-paper" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-black text-navy-900 md:text-4xl">Fale com a gente</h2>
          <ul className="mt-8 grid gap-4">
            {items.map(({ icon: I, title, label, href }) => (
              <li key={title} className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                  <I aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-medium text-slate-500">{title}</span>
                  {href ? (
                    <a href={href} className="font-semibold text-navy-900 hover:text-brand" target="_blank" rel="noreferrer">{label}</a>
                  ) : (
                    <span className="font-semibold text-navy-900">{label}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <iframe
          title="Localização da ARN Soluções Energéticas"
          src={MAP_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-80 w-full rounded-2xl ring-1 ring-slate-200 lg:h-full lg:min-h-80"
        />
      </div>
    </section>
  );
}

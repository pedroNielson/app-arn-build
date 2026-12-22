"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-900/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 md:h-20">
        <a href="#top" aria-label="ARN Soluções Energéticas, início">
          <Image src="/images/logo.png" alt="ARN Soluções Energéticas" width={600} height={417} priority className="h-14 w-auto md:h-16" />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {nav.map((item) =>
            item.children ? (
              // Submenu abre com hover e com foco do teclado (focus-within)
              <div key={item.href} className="group relative">
                <a href={item.href} aria-haspopup="true" className="flex items-center gap-1 text-sm text-white/80 hover:text-white group-focus-within:text-white">
                  {item.label}
                  <ChevronDown className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
                </a>
                <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="rounded-xl border border-white/10 bg-navy-900 p-2 shadow-2xl">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <a href={c.href} className="block rounded-lg px-3 py-2.5 text-sm text-white/80 hover:bg-white/5 hover:text-white focus-visible:bg-white/5">
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <a key={item.href} href={item.href} className="text-sm text-white/80 hover:text-white">{item.label}</a>
            ),
          )}
          <Button href="#orcamento" size="sm">Pedir orçamento</Button>
        </nav>

        <button className="md:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-white/10 px-5 pb-5 md:hidden">
          <ul className="grid">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={close} className="block py-3 text-white/90">{item.label}</a>
                {item.children && (
                  <ul className="mb-2 grid border-l border-white/15 pl-4">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <a href={c.href} onClick={close} className="block py-2 text-sm text-white/70">{c.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Button href="#orcamento" onClick={close} className="mt-3 w-full">Pedir orçamento</Button>
        </nav>
      )}
    </header>
  );
}

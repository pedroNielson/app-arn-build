"use client";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

/** No celular, o botão some enquanto o simulador está na tela para não cobrir o card. */
export function WhatsAppFab() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.querySelector("[data-hide-fab]");
    const mobile = window.matchMedia("(max-width: 1023px)");
    if (!target) return;
    let visible = false;
    const update = () => setHidden(visible && mobile.matches);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }, { threshold: 0.15 });
    io.observe(target);
    mobile.addEventListener("change", update);
    return () => { io.disconnect(); mobile.removeEventListener("change", update); };
  }, []);

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      tabIndex={hidden ? -1 : undefined}
      className={cn(
        "fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-[opacity,translate,scale] duration-300 hover:scale-105",
        hidden && "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <MessageCircle />
    </a>
  );
}

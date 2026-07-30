"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Icon } from "@/components/icons";

// Панель быстрой связи: на телефоне — липкая полоса снизу с крупными
// кнопками, на десктопе — плавающая круглая кнопка WhatsApp.
// Появляется после того, как пользователь пролистал первый экран,
// чтобы не перекрывать кнопки в Hero.
export default function QuickContact() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Мобильная нижняя панель */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 md:hidden transition-transform duration-300 ${
          shown ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-3 mb-3 flex gap-2 rounded-2xl border border-ink/10 bg-cream/95 p-2 shadow-lg backdrop-blur">
          <a
            href={site.contact.phoneHref}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-moss py-3.5 text-sm font-semibold text-cream active:scale-[0.98]"
          >
            <Icon name="phone" className="h-5 w-5" />
            Позвонить
          </a>
          <a
            href={site.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1faa53] py-3.5 text-sm font-semibold text-white active:scale-[0.98]"
          >
            <Icon name="whatsapp" className="h-5 w-5" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* Плавающая кнопка WhatsApp для десктопа */}
      <a
        href={site.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать в WhatsApp"
        className={`fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#1faa53] text-white shadow-lg transition-all hover:scale-105 hover:bg-[#189247] md:flex ${
          shown ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Icon name="whatsapp" className="h-7 w-7" />
      </a>
    </>
  );
}

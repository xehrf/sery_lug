"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Icon } from "@/components/icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-cream/95 backdrop-blur shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#top"
          className="font-serif text-lg font-bold tracking-wide text-moss-dark"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </a>

        <nav className="hidden gap-8 md:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-moss-dark"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={site.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-moss px-5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-moss-dark md:inline-flex"
        >
          <Icon name="whatsapp" className="h-4 w-4" />
          Написать нам
        </a>

        <div className="flex items-center gap-1 md:hidden">
          <a
            href={site.contact.phoneHref}
            aria-label="Позвонить"
            className="flex h-10 w-10 items-center justify-center rounded-full text-moss-dark"
          >
            <Icon name="phone" className="h-6 w-6" />
          </a>
          <button
            type="button"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="flex h-10 w-10 items-center justify-center text-ink"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="h-7 w-7" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-ink/10 bg-cream px-5 pb-4 md:hidden">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-3 text-base font-medium text-ink/80 hover:bg-cream-dark"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#1faa53] px-5 py-3 text-center text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            Написать в WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}

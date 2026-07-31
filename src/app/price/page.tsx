import Link from "next/link";
import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/icons";

export default function PricePage() {
  return (
    <main className="bg-cream min-h-screen">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-4">
            <p className="font-semibold uppercase tracking-[0.2em] text-wheat-dark">
              Домик
            </p>
            <h1 className="max-w-3xl font-serif text-3xl font-bold text-moss-dark md:text-4xl">
              Домик: цены и фото
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink/80">
              Уютный домик на базе отдыха. Точные цены и наличие мест уточняйте при бронировании.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-[2rem] border border-moss/10 bg-moss/5 p-6 shadow-sm"
              >
                <div className="flex h-64 items-center justify-center rounded-[1.75rem] bg-gradient-to-br from-wheat/80 via-cream to-moss/10 text-center text-sm uppercase tracking-[0.2em] text-ink/50">
                  Фото скоро
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="rounded-[2rem] border border-moss/10 bg-cream-dark/70 p-8">
              <p className="font-semibold uppercase tracking-[0.2em] text-wheat-dark">
                Информация
              </p>
              <h2 className="mt-4 font-serif text-2xl font-bold text-moss-dark">
                Домик на базе
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink/80">
                {site.stay.lead}
              </p>
              <div className="mt-6 space-y-3 text-sm text-ink/80">
                <p>Цена за сутки: уточняйте при бронировании.</p>
                <p>Вместимость: до 5 человек.</p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-moss px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-moss-dark"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  Написать нам
                </a>
                <Link
                  href="/#gallery"
                  className="inline-flex items-center justify-center rounded-full border border-moss/20 bg-cream px-5 py-3 text-sm font-semibold text-moss-dark transition-colors hover:bg-cream/80"
                >
                  Назад в галерею
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}

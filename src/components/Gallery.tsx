import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/icons";
import Link from "next/link";

const tints = [
  "from-moss/25 to-moss-light/10",
  "from-wheat/30 to-wheat-dark/10",
  "from-ember/25 to-wheat/10",
  "from-moss-light/25 to-cream-dark",
  "from-bark/20 to-wheat/10",
  "from-moss/20 to-bark/10",
];

export default function Gallery() {
  return (
    <section id="gallery" className="overflow-hidden bg-cream-dark/50 py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-semibold uppercase tracking-[0.2em] text-wheat-dark">
                {site.gallery.title}
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-bold text-moss-dark md:text-4xl">
                {site.gallery.lead}
              </h2>
            </div>
            <span className="hidden shrink-0 items-center gap-1 text-sm text-ink/40 sm:flex md:hidden">
              {site.gallery.swipeHint}
              <Icon name="chevron" className="h-4 w-4 -rotate-90" />
            </span>
          </div>
        </Reveal>
      </div>

      {/* Мобайл: горизонтальная карусель со snap. Десктоп: сетка. */}
      <Reveal delay={100}>
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-auto md:max-w-6xl md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-8 md:pb-0">
          {site.gallery.items.map((item, i) => {
            const cardContent = (
              <div
                className={`group relative flex aspect-[4/3] w-[72%] shrink-0 snap-center flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-moss/10 bg-gradient-to-br sm:w-[46%] md:w-auto ${tints[i % tints.length]}`}
              >
                {/* Если для элемента указано локальное изображение — показываем его как фон */}
                {'image' in item && item.image ? (
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : null}

                {/* Наложение для читаемости текста */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                  <Icon
                    name={item.icon}
                    className="h-10 w-10 text-moss-dark/70 transition-transform duration-300 group-hover:scale-110 md:h-12 md:w-12"
                  />
                  <span className="font-serif text-base font-semibold text-moss-dark md:text-lg">
                    {item.caption}
                  </span>
                  {!('image' in item && item.image) ? (
                    <span className="absolute bottom-2 right-3 text-[11px] uppercase tracking-wide text-ink/40">
                      Подробнее
                    </span>
                  ) : null}
                </div>
              </div>
            );

            return (
              <Link key={item.caption} href={item.href} className="contents">
                {cardContent}
              </Link>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
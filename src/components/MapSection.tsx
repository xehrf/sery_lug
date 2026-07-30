import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/icons";

export default function MapSection() {
  const { lat, lon } = site.coords;

  return (
    <section id="map" className="bg-cream-dark/50 py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="font-semibold uppercase tracking-[0.2em] text-wheat-dark">
            {site.map.title}
          </p>
          <h2 className="mt-3 flex flex-wrap items-center gap-2 font-serif text-3xl font-bold text-moss-dark md:text-4xl">
            <Icon name="pin" className="h-7 w-7 text-ember" />
            {site.map.lead}{" "}
            <span className="font-sans text-xl font-normal text-ink/70 md:text-2xl">
              {lat}, {lon}
            </span>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-moss/15 shadow-sm">
            <iframe
              title="Карта: Серый Луг"
              src={site.map.osmEmbedUrl}
              className="h-[420px] w-full grayscale-[10%]"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={site.map.yandexLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-moss px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-moss-dark"
            >
              Открыть в Яндекс.Картах
            </a>
            <a
              href={site.map.googleLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-bark/30 px-5 py-2.5 text-sm font-semibold text-bark transition-colors hover:bg-cream"
            >
              Открыть в Google Maps
            </a>
            <a
              href={site.map.osmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-bark/30 px-5 py-2.5 text-sm font-semibold text-bark transition-colors hover:bg-cream"
            >
              OpenStreetMap
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

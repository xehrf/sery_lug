import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/icons";

export default function Pricing() {
  return (
    <section id="stay" className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="font-semibold uppercase tracking-[0.2em] text-wheat-dark">
            {site.stay.title}
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl font-bold text-moss-dark md:text-4xl">
            {site.stay.lead}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {site.stay.options.map((option, i) => (
            <Reveal key={option.title} delay={i * 100}>
              <div className="flex h-full flex-col rounded-2xl border border-moss/15 bg-cream-dark/40 p-7">
                <Icon
                  name={i === 0 ? "cabin" : i === 1 ? "meadow" : "fire"}
                  className="h-9 w-9 text-moss"
                />
                <h3 className="mt-4 font-serif text-xl font-bold text-moss-dark">
                  {option.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                  {option.text}
                </p>
                <p className="mt-5 text-sm font-semibold text-wheat-dark">
                  {option.price}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <p className="mt-8 text-sm text-ink/60">{site.stay.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

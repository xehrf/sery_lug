import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import { Icon, type IconName } from "@/components/icons";

const featureIcons: IconName[] = ["leaf", "pin", "meadow", "stars"];

export default function About() {
  return (
    <section id="about" className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="font-semibold uppercase tracking-[0.2em] text-wheat-dark">
            {site.about.title}
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl font-bold text-moss-dark md:text-4xl">
            {site.about.lead}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Reveal delay={100} className="space-y-5 text-ink/80">
            {site.about.body.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={200}>
            <div className="grid gap-5 sm:grid-cols-2">
              {site.about.features.map((feature, i) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-moss/15 bg-cream-dark/60 p-5"
                >
                  <Icon
                    name={featureIcons[i % featureIcons.length]}
                    className="h-8 w-8 text-moss"
                  />
                  <h3 className="mt-3 font-serif text-lg font-bold text-moss-dark">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/70">{feature.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/icons";

export default function Contact() {
  const c = site.contact;

  return (
    <section id="contact" className="bg-moss-dark py-24 text-cream">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <Reveal>
          <p className="font-semibold uppercase tracking-[0.2em] text-wheat">
            {c.title}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold md:text-4xl">
            {c.lead}
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 rounded-3xl border border-cream/15 bg-cream/5 p-6 md:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-wheat/20 font-serif text-2xl font-bold text-wheat">
                {c.host.slice(0, 1)}
              </div>
              <div>
                <p className="text-sm text-cream/60">{c.hostLabel}</p>
                <p className="font-serif text-2xl font-bold">{c.host}</p>
              </div>
            </div>

            <a
              href={c.phoneHref}
              className="mt-6 block font-serif text-3xl font-bold tracking-wide text-cream transition-colors hover:text-wheat md:text-4xl"
            >
              {c.phoneDisplay}
            </a>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={c.phoneHref}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-wheat py-4 text-base font-semibold text-moss-dark transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Icon name="phone" className="h-5 w-5" />
                {c.callLabel}
              </a>
              <a
                href={c.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1faa53] py-4 text-base font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                {c.whatsappLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

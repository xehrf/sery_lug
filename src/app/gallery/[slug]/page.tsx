import { notFound } from "next/navigation";
import Link from "next/link";
import { site } from "@/content/site";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/icons";

export function generateStaticParams() {
  return Object.keys(site.gallery.details).map((slug) => ({ slug }));
}

export default function GalleryItemPage({
  params,
}: {
  params: { slug: string };
}) {
  const details = site.gallery.details as Record<string, typeof site.gallery.details[keyof typeof site.gallery.details]>;
  const page = details[params.slug];
  const item = site.gallery.items.find((item) => item.slug === params.slug);

  if (!page || !item) {
    notFound();
  }

  return (
    <main className="bg-cream min-h-screen">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-4">
            <p className="font-semibold uppercase tracking-[0.2em] text-wheat-dark">
              {page.title}
            </p>
            <h1 className="max-w-3xl font-serif text-3xl font-bold text-moss-dark md:text-4xl">
              {page.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink/80">
              {page.lead}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((index) => (
              <div
                key={index}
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
          <div className="mt-12 rounded-[2rem] border border-moss/10 bg-cream-dark/70 p-8">
            <div className="space-y-6 text-ink/80">
              {page.body.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}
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
        </Reveal>
      </div>
    </main>
  );
}

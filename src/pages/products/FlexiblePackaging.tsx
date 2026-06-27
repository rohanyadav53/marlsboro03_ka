import { Layers } from "lucide-react";
import { useT } from "../../i18n/I18nContext";
import { Seo } from "../../components/Seo";
import PageHero from "../../components/PageHero";
import { Section, SectionHeading, ImagePlaceholder } from "../../components/ui";
import { FadeIn } from "../../components/Motion";
import { CtaBand } from "../../components/blocks";
import { PATHS } from "../../i18n/navigation";

export default function FlexiblePackaging() {
  const t = useT();
  const p = t.products.flexible;
  return (
    <>
      <Seo title={p.hero.heading} path={PATHS.flexible} />
      <PageHero
        eyebrow={p.hero.eyebrow}
        title={p.hero.heading}
        crumbs={[{ label: t.nav.products, to: PATHS.products }, { label: p.hero.heading }]}
      />
      <Section bg="white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="text-lg leading-relaxed text-muted">{p.intro}</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <ImagePlaceholder ratio="3/2" icon={Layers} caption={t.common.photoCaption} />
          </FadeIn>
        </div>
      </Section>
      <Section bg="surface">
        <FadeIn>
          <SectionHeading eyebrow={t.products.hero.eyebrow} title={p.linesHeading} />
        </FadeIn>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p.lines.map((l, i) => (
            <FadeIn key={l.name} delay={(i % 3) * 0.07}>
              <div className="h-full rounded-2xl border border-line bg-white p-6">
                <h3 className="font-display text-base font-bold text-ink">{l.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{l.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

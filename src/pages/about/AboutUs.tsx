import { Factory } from "lucide-react";
import { useT } from "../../i18n/I18nContext";
import { Seo } from "../../components/Seo";
import PageHero from "../../components/PageHero";
import { Section, SectionHeading, ImagePlaceholder } from "../../components/ui";
import { FadeIn } from "../../components/Motion";
import { ValuesList, ProcessSteps, CtaBand } from "../../components/blocks";
import { PATHS } from "../../i18n/navigation";

export default function AboutUs() {
  const t = useT();
  return (
    <>
      <Seo title={t.nav.about} path={PATHS.about} />
      <PageHero eyebrow={t.about.hero.eyebrow} title={t.about.hero.heading} sub={t.about.hero.sub} crumbs={[{ label: t.nav.about }]} />

      <Section bg="white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <SectionHeading eyebrow={t.about.hero.eyebrow} title={t.about.overview.heading} align="start" />
            <p className="mt-5 leading-relaxed text-muted">{t.about.overview.body1}</p>
            <p className="mt-4 leading-relaxed text-muted">{t.about.overview.body2}</p>
            <div className="mt-6 rounded-xl border border-line bg-surface p-5">
              <div className="eyebrow text-red">{t.about.overview.sectorsLabel}</div>
              <p className="mt-2 text-sm font-medium text-ink/80">{t.about.overview.sectors}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <ImagePlaceholder ratio="4/3" icon={Factory} caption={t.common.photoCaption} />
          </FadeIn>
        </div>
      </Section>

      <Section bg="surface">
        <FadeIn>
          <SectionHeading eyebrow={t.about.values.eyebrow} title={t.about.values.heading} sub={t.about.values.sub} />
        </FadeIn>
        <div className="mt-12">
          <ValuesList />
        </div>
      </Section>

      <Section bg="white">
        <FadeIn>
          <SectionHeading eyebrow={t.about.process.eyebrow} title={t.about.process.heading} sub={t.about.process.sub} />
        </FadeIn>
        <div className="mt-12">
          <ProcessSteps />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

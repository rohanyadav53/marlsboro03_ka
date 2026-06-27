import { Quote } from "lucide-react";
import { useT } from "../../i18n/I18nContext";
import { Seo } from "../../components/Seo";
import PageHero from "../../components/PageHero";
import { Section } from "../../components/ui";
import { FadeIn } from "../../components/Motion";
import { CtaBand } from "../../components/blocks";
import { PATHS } from "../../i18n/navigation";

export default function Founder() {
  const t = useT();
  return (
    <>
      <Seo title={t.about.founder.heading} path={PATHS.aboutFounder} />
      <PageHero
        eyebrow={t.about.founder.eyebrow}
        title={t.about.founder.heading}
        crumbs={[{ label: t.nav.about, to: PATHS.about }, { label: t.navGroups.about.founder }]}
      />
      <Section bg="white">
        <FadeIn>
          <figure className="mx-auto max-w-3xl rounded-3xl border border-line bg-surface p-8 sm:p-12">
            <Quote className="h-10 w-10 text-red" />
            <blockquote className="mt-5 font-display text-xl font-medium leading-relaxed text-ink sm:text-2xl">
              {t.about.founder.body}
            </blockquote>
            <figcaption className="mt-6">
              <p className="font-semibold text-ink">{t.about.founder.thanks}</p>
              <p className="text-sm text-muted">{t.about.founder.cite}</p>
            </figcaption>
          </figure>
        </FadeIn>
      </Section>
      <CtaBand />
    </>
  );
}

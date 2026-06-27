import { Info } from "lucide-react";
import { useT } from "../i18n/I18nContext";
import { Seo } from "../components/Seo";
import PageHero from "../components/PageHero";
import { Section } from "../components/ui";
import { FadeIn } from "../components/Motion";
import { CertGrid, CtaBand } from "../components/blocks";
import { PATHS } from "../i18n/navigation";

export default function Certifications() {
  const t = useT();
  return (
    <>
      <Seo title={t.certifications.hero.heading} description={t.certifications.hero.sub} path={PATHS.certifications} />
      <PageHero
        eyebrow={t.certifications.hero.eyebrow}
        title={t.certifications.hero.heading}
        sub={t.certifications.hero.sub}
        crumbs={[{ label: t.nav.certifications }]}
      />
      <Section bg="white">
        <FadeIn>
          <div className="mb-10 flex items-start gap-3 rounded-xl border border-blue-50 bg-blue-50 p-4 text-sm text-blue-700">
            <Info className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{t.certifications.disclaimer}</p>
          </div>
        </FadeIn>
        <CertGrid />
      </Section>
      <CtaBand />
    </>
  );
}

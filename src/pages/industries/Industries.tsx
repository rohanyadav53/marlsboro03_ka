import { useT } from "../../i18n/I18nContext";
import { Seo } from "../../components/Seo";
import PageHero from "../../components/PageHero";
import { Section, SectionHeading } from "../../components/ui";
import { FadeIn } from "../../components/Motion";
import { IndustryCards, CtaBand } from "../../components/blocks";
import { PATHS } from "../../i18n/navigation";

export default function Industries() {
  const t = useT();
  return (
    <>
      <Seo title={t.industries.hero.heading} description={t.industries.hero.sub} path={PATHS.industries} />
      <PageHero
        eyebrow={t.industries.hero.eyebrow}
        title={t.industries.hero.heading}
        sub={t.industries.hero.sub}
        crumbs={[{ label: t.nav.industries }]}
      />
      <Section bg="white">
        <FadeIn>
          <SectionHeading eyebrow={t.industries.hero.eyebrow} title={t.industries.overviewHeading} />
        </FadeIn>
        <div className="mt-14">
          <IndustryCards />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

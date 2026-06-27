import { useT } from "../../i18n/I18nContext";
import { Seo } from "../../components/Seo";
import PageHero from "../../components/PageHero";
import { Section, SectionHeading } from "../../components/ui";
import { FadeIn } from "../../components/Motion";
import { ProductCards, CtaBand } from "../../components/blocks";
import { PATHS } from "../../i18n/navigation";

export default function Products() {
  const t = useT();
  return (
    <>
      <Seo title={t.products.hero.heading} description={t.products.hero.sub} path={PATHS.products} />
      <PageHero
        eyebrow={t.products.hero.eyebrow}
        title={t.products.hero.heading}
        sub={t.products.hero.sub}
        crumbs={[{ label: t.nav.products }]}
      />
      <Section bg="white">
        <FadeIn>
          <SectionHeading eyebrow={t.products.hero.eyebrow} title={t.products.overviewHeading} />
        </FadeIn>
        <div className="mt-14">
          <ProductCards />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

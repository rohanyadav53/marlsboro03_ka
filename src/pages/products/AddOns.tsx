import { SlidersHorizontal } from "lucide-react";
import { useT } from "../../i18n/I18nContext";
import { Seo } from "../../components/Seo";
import PageHero from "../../components/PageHero";
import { Section, ImagePlaceholder } from "../../components/ui";
import { FadeIn } from "../../components/Motion";
import { CtaBand } from "../../components/blocks";
import { PATHS } from "../../i18n/navigation";

export default function AddOns() {
  const t = useT();
  const p = t.products.addOns;
  return (
    <>
      <Seo title={p.hero.heading} path={PATHS.addOns} />
      <PageHero
        eyebrow={p.hero.eyebrow}
        title={p.hero.heading}
        crumbs={[{ label: t.nav.products, to: PATHS.products }, { label: p.hero.heading }]}
      />
      <Section bg="white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="text-lg leading-relaxed text-muted">{p.intro}</p>
            <h2 className="mt-8 font-display text-xl font-bold text-ink">{p.itemsHeading}</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {p.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink/75 transition-colors hover:border-red/40 hover:text-red"
                >
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.1}>
            <ImagePlaceholder ratio="3/2" icon={SlidersHorizontal} caption={t.common.photoCaption} />
          </FadeIn>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

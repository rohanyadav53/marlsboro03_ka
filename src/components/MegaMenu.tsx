import { Link } from "react-router-dom";
import { useT } from "../i18n/I18nContext";
import { ABOUT_MENU, INDUSTRIES, PATHS, PRODUCT_MENU, industryPath } from "../i18n/navigation";

export type MegaType = "about" | "products" | "industries";

export function MegaPanel({ type, onNav }: { type: MegaType; onNav: () => void }) {
  if (type === "about") return <AboutPanel onNav={onNav} />;
  if (type === "products") return <ProductsPanel onNav={onNav} />;
  return <IndustriesPanel onNav={onNav} />;
}

function AboutPanel({ onNav }: { onNav: () => void }) {
  const t = useT();
  return (
    <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-5">
      {ABOUT_MENU.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          onClick={onNav}
          className="rounded-md px-3 py-2.5 text-sm font-semibold text-ink/80 transition-colors hover:bg-surface hover:text-blue"
        >
          {label(t)}
        </Link>
      ))}
    </div>
  );
}

function ProductsPanel({ onNav }: { onNav: () => void }) {
  const t = useT();
  return (
    <div className="mega-columns">
      {PRODUCT_MENU.map(({ to, title, items }, colIdx) => (
        <div
          key={to}
          className={`mega-col ${colIdx < PRODUCT_MENU.length - 1 ? "mega-col-divider" : ""}`}
        >
          <Link
            to={to}
            onClick={onNav}
            className="mb-3 block text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:text-blue"
          >
            {title(t)}
          </Link>
          <ul className="space-y-0.5">
            {items.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.slug ? `/products/${item.slug}` : to}
                  onClick={onNav}
                  className="block rounded-md px-2 py-1.5 text-[0.82rem] text-muted transition-colors hover:bg-surface hover:text-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function IndustriesPanel({ onNav }: { onNav: () => void }) {
  const t = useT();
  // Split industries into columns of ~3 each
  const colSize = Math.ceil(INDUSTRIES.length / 3);
  const cols = [
    INDUSTRIES.slice(0, colSize),
    INDUSTRIES.slice(colSize, colSize * 2),
    INDUSTRIES.slice(colSize * 2),
  ];

  return (
    <div className="mega-columns mega-columns--3">
      {cols.map((col, colIdx) => (
        <div
          key={colIdx}
          className={`mega-col ${colIdx < cols.length - 1 ? "mega-col-divider" : ""}`}
        >
          <ul className="space-y-0.5">
            {col.map(({ id, slug }) => (
              <li key={slug}>
                <Link
                  to={industryPath(slug)}
                  onClick={onNav}
                  className="block rounded-md px-2 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-surface hover:text-blue"
                >
                  {t.industries.items[id].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="col-span-full mt-4 border-t border-line pt-3">
        <Link
          to={PATHS.industries}
          onClick={onNav}
          className="text-sm font-semibold text-blue hover:underline"
        >
          {t.cta.allIndustries} →
        </Link>
      </div>
    </div>
  );
}

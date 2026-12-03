import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CatalogFiltersPanel, SortSelect } from "../components/product/CatalogFilters";
import { ProductGrid } from "../components/product/ProductGrid";
import { Button } from "../components/ui/Button";
import {
  DEFAULT_FILTERS,
  filterProducts,
  listProducts,
  parseFilters,
} from "../services/catalog";
import type { CatalogFilters } from "../types/catalog";

interface CatalogPageProps {
  preset?: Partial<CatalogFilters>;
  title?: string;
  subtitle?: string;
  wide?: boolean;
}

function CatalogPage({ preset = {}, title, subtitle, wide = false }: CatalogPageProps) {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filters = useMemo(
    () => ({ ...DEFAULT_FILTERS, ...preset, ...parseFilters(params) }),
    [params, preset],
  );
  const products = useMemo(() => filterProducts(listProducts(), filters), [filters]);

  const updateFilters = (patch: Partial<CatalogFilters>) => {
    const next = new URLSearchParams(params);
    const write = (key: string, value: string) => {
      if (value) next.set(key, value);
      else next.delete(key);
    };

    if ("query" in patch) write("q", patch.query ?? "");
    if ("category" in patch) write("category", patch.category ?? "");
    if ("platform" in patch) write("platform", patch.platform ?? "");
    if ("minPrice" in patch) write("min", patch.minPrice ?? "");
    if ("maxPrice" in patch) write("max", patch.maxPrice ?? "");
    if ("onlyOffers" in patch) write("offers", patch.onlyOffers ? "1" : "");
    if ("onlyAvailable" in patch) write("available", patch.onlyAvailable ? "1" : "");
    if ("sort" in patch) write("sort", patch.sort === "relevance" ? "" : patch.sort ?? "");

    setParams(next, { replace: true });
  };

  const resetFilters = () => setParams(new URLSearchParams(), { replace: true });

  return (
    <div className="container">
      <div className="page-intro">
        <p className="section__eyebrow">Catálogo ALMARX</p>
        <h1>{title ?? (filters.onlyOffers ? "Ofertas" : "Explorá el catálogo")}</h1>
        <p>
          {subtitle ??
            (filters.query
              ? `Resultados para «${filters.query}». Ajustá los filtros para encontrar lo que buscás.`
              : "Encontrá juegos, membresías, gift cards y recargas digitales.")}
        </p>
      </div>

      <div className={`catalog-layout${wide ? " catalog-layout--wide" : ""}`}>
        <div className="catalog-sidebar" hidden={!filtersOpen}>
          <CatalogFiltersPanel
            filters={filters}
            onChange={updateFilters}
            onReset={resetFilters}
          />
        </div>
        <div>
          <div className="catalog-toolbar">
            <div className="catalog-toolbar__info">
              <strong>{products.length}</strong> productos encontrados
            </div>
            <div className="catalog-toolbar__actions">
              <Button
                variant="secondary"
                className="filters-toggle"
                onClick={() => setFiltersOpen((current) => !current)}
                aria-expanded={filtersOpen}
              >
                {filtersOpen ? "Ocultar filtros" : "Mostrar filtros"}
              </Button>
              <SortSelect
                value={filters.sort}
                onChange={(sort) => updateFilters({ sort })}
              />
            </div>
          </div>
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  );
}

export { CatalogPage };

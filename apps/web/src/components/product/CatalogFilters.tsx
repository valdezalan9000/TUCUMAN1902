import { listCategories, listPlatforms } from "../../services/catalog";
import type { CatalogFilters, SortOption } from "../../types/catalog";
import { Button } from "../ui/Button";

interface CatalogFiltersProps {
  filters: CatalogFilters;
  onChange: (patch: Partial<CatalogFilters>) => void;
  onReset: () => void;
}

function CatalogFiltersPanel({ filters, onChange, onReset }: CatalogFiltersProps) {
  const categories = listCategories();
  const platforms = listPlatforms();

  return (
    <div className="filters">
      <div className="filters__head">
        <h2>Filtros</h2>
        <button type="button" className="filters__reset" onClick={onReset}>
          Limpiar
        </button>
      </div>
      <div className="filters__group">
        <label className="filters__label" htmlFor="filter-category">
          Categoría
        </label>
        <select
          id="filter-category"
          className="filters__control"
          value={filters.category}
          onChange={(event) => onChange({ category: event.target.value })}
        >
          <option value="">Todas las categorías</option>
          {categories.map((category) => (
            <option value={category.slug} key={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="filters__group">
        <label className="filters__label" htmlFor="filter-platform">
          Plataforma
        </label>
        <select
          id="filter-platform"
          className="filters__control"
          value={filters.platform}
          onChange={(event) => onChange({ platform: event.target.value })}
        >
          <option value="">Todas las plataformas</option>
          {platforms.map((platform) => (
            <option value={platform} key={platform}>
              {platform}
            </option>
          ))}
        </select>
      </div>
      <div className="filters__group">
        <span className="filters__label">Precio (ARS)</span>
        <div className="filters__range">
          <input
            className="filters__control"
            type="number"
            min="0"
            placeholder="Mínimo"
            aria-label="Precio mínimo"
            value={filters.minPrice}
            onChange={(event) => onChange({ minPrice: event.target.value })}
          />
          <input
            className="filters__control"
            type="number"
            min="0"
            placeholder="Máximo"
            aria-label="Precio máximo"
            value={filters.maxPrice}
            onChange={(event) => onChange({ maxPrice: event.target.value })}
          />
        </div>
      </div>
      <div className="filters__group">
        <span className="filters__label">Disponibilidad</span>
        <label className="filters__check">
          <input
            type="checkbox"
            checked={filters.onlyOffers}
            onChange={(event) => onChange({ onlyOffers: event.target.checked })}
          />
          Solo ofertas
        </label>
        <label className="filters__check">
          <input
            type="checkbox"
            checked={filters.onlyAvailable}
            onChange={(event) => onChange({ onlyAvailable: event.target.checked })}
          />
          Solo disponibles
        </label>
      </div>
      <Button variant="secondary" fullWidth onClick={onReset}>
        Restablecer filtros
      </Button>
    </div>
  );
}

function SortSelect({
  value,
  onChange,
}: {
  value: SortOption;
  onChange: (value: SortOption) => void;
}) {
  return (
    <label className="catalog-toolbar__select">
      Ordenar por
      <select value={value} onChange={(event) => onChange(event.target.value as SortOption)}>
        <option value="relevance">Relevancia</option>
        <option value="price-asc">Menor precio</option>
        <option value="price-desc">Mayor precio</option>
        <option value="popularity">Popularidad</option>
        <option value="newest">Novedades</option>
      </select>
    </label>
  );
}

export { CatalogFiltersPanel, SortSelect };

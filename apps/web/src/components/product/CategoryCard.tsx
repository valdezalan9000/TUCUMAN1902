import { Link } from "react-router-dom";
import type { Category } from "../../types/catalog";
import type { CSSProperties } from "react";

function CategoryCard({ category }: { category: Category }) {
  const style = { "--media-accent": category.accent } as CSSProperties;

  return (
    <Link className="category-card" to={`/catalogo?category=${category.slug}`}>
      <div className="category-card__media">
        <div className="product-media" style={style}>
          <span className="product-media__glow" />
          <span className="product-media__mark">{category.name}</span>
        </div>
      </div>
      <div className="category-card__body">
        <h3 className="category-card__name">{category.name}</h3>
        <p className="category-card__description">{category.description}</p>
        <span className="category-card__count">{category.count} productos</span>
      </div>
    </Link>
  );
}

export { CategoryCard };

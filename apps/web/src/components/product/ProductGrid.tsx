import type { Product } from "../../types/catalog";
import { ProductCard } from "./ProductCard";

function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h2>No encontramos productos</h2>
        <p>Probá con otros filtros o volvé a cargar el catálogo completo.</p>
      </div>
    );
  }

  return (
    <div className="grid-products">
      {products.map((product) => (
        <ProductCard product={product} key={product.id} />
      ))}
    </div>
  );
}

export { ProductGrid };

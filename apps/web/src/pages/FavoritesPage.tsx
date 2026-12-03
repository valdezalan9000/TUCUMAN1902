import { Link } from "react-router-dom";
import { ProductGrid } from "../components/product/ProductGrid";
import { buttonClass } from "../components/ui/Button";
import { useFavorites } from "../context/FavoritesContext";

function FavoritesPage() {
  const { products } = useFavorites();

  if (products.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>No guardaste favoritos todavía</h2>
          <p>Tocá el corazón en cualquier producto para guardarlo y encontrarlo después.</p>
          <Link className={buttonClass("primary")} to="/catalogo">
            Explorar catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-intro">
        <p className="section__eyebrow">Tu lista</p>
        <h1>Mis favoritos</h1>
        <p>{products.length} productos guardados en este dispositivo para la vista previa.</p>
      </div>
      <section className="section section--tight">
        <ProductGrid products={products} />
      </section>
    </div>
  );
}

export { FavoritesPage };

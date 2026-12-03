import { Link } from "react-router-dom";
import { CategoryCard } from "../components/product/CategoryCard";
import { HeroCarousel } from "../components/product/HeroCarousel";
import { ProductGrid } from "../components/product/ProductGrid";
import { BoltIcon, HeadphonesIcon, ShieldIcon, TruckIcon } from "../components/ui/icons";
import { listCategories, listProducts } from "../services/catalog";
import type { Product } from "../types/catalog";

interface ProductSectionProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  to: string;
  linkLabel?: string;
  products: Product[];
}

function ProductSection({
  eyebrow,
  title,
  subtitle,
  to,
  linkLabel = "Ver todo",
  products,
}: ProductSectionProps) {
  return (
    <section className="section container">
      <div className="section__head">
        <div>
          <p className="section__eyebrow">{eyebrow}</p>
          <h2 className="section__title">{title}</h2>
          {subtitle && <p className="section__subtitle">{subtitle}</p>}
        </div>
        <Link className="section__link" to={to}>
          {linkLabel} →
        </Link>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}

function HomePage() {
  const products = listProducts();
  const categories = listCategories();

  return (
    <>
      <div className="container section section--tight">
        <HeroCarousel />
        <div className="benefit-strip">
          <div className="benefit">
            <span className="benefit__icon"><ShieldIcon size={19} /></span>
            <div>
              <p className="benefit__title">Compra con confianza</p>
              <p className="benefit__text">Pagos verificados desde el servidor</p>
            </div>
          </div>
          <div className="benefit">
            <span className="benefit__icon"><BoltIcon size={19} /></span>
            <div>
              <p className="benefit__title">Entrega guiada</p>
              <p className="benefit__text">Tu código al correo verificado</p>
            </div>
          </div>
          <div className="benefit">
            <span className="benefit__icon"><TruckIcon size={19} /></span>
            <div>
              <p className="benefit__title">Catálogo digital</p>
              <p className="benefit__text">Sin envíos físicos ni esperas</p>
            </div>
          </div>
          <div className="benefit">
            <span className="benefit__icon"><HeadphonesIcon size={19} /></span>
            <div>
              <p className="benefit__title">Soporte dedicado</p>
              <p className="benefit__text">Consultas y reclamos en un lugar</p>
            </div>
          </div>
        </div>
      </div>

      <ProductSection
        eyebrow="Selección ALMARX"
        title="Productos destacados"
        subtitle="Los favoritos de nuestra comunidad, elegidos para vos."
        to="/catalogo"
        products={products.filter((item) => item.featured)}
      />
      <ProductSection
        eyebrow="Tendencias"
        title="Los más vendidos"
        to="/catalogo?sort=popularity"
        products={products.filter((item) => item.bestSeller)}
      />
      <ProductSection
        eyebrow="Novedades"
        title="Últimos lanzamientos"
        to="/catalogo?sort=newest"
        products={products.filter((item) => item.newRelease)}
      />
      <ProductSection
        eyebrow="Precios especiales"
        title="Ofertas de la semana"
        to="/ofertas"
        products={products.filter((item) => item.onSale)}
      />

      <section className="section container">
        <div className="section__head">
          <div>
            <p className="section__eyebrow">Explorá</p>
            <h2 className="section__title">Categorías principales</h2>
            <p className="section__subtitle">
              Juegos, suscripciones y saldo digital organizados para encontrarlo rápido.
            </p>
          </div>
          <Link className="section__link" to="/categorias">
            Ver todas →
          </Link>
        </div>
        <div className="grid-categories">
          {categories.map((category) => (
            <CategoryCard category={category} key={category.slug} />
          ))}
        </div>
      </section>

      <ProductSection
        eyebrow="Entretenimiento"
        title="Membresías"
        subtitle="Suscripciones para jugar, ver series y escuchar música."
        to="/catalogo?category=membresias"
        products={products.filter((item) => item.category === "membresias").slice(0, 4)}
      />
      <ProductSection
        eyebrow="Saldo digital"
        title="Gift cards y recargas"
        to="/catalogo?category=gift-cards"
        products={products.filter((item) => item.category === "gift-cards").slice(0, 4)}
      />
      <ProductSection
        eyebrow="Para vos"
        title="Recomendados"
        to="/catalogo"
        products={products.filter((item) => item.available).slice(8, 12)}
      />
    </>
  );
}

export { HomePage };

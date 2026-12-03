import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ProductGrid } from "../components/product/ProductGrid";
import { ProductMedia } from "../components/product/ProductMedia";
import { Badge } from "../components/ui/Badge";
import { Button, buttonClass } from "../components/ui/Button";
import { HeartIcon } from "../components/ui/icons";
import { Price } from "../components/ui/Price";
import { Rating } from "../components/ui/Rating";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import { getDiscountPercent, getProductBySlug, listProducts } from "../services/catalog";

function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();
  const { isFavorite, toggle } = useFavorites();

  if (!product) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>Producto no encontrado</h2>
          <p>Es posible que el enlace haya cambiado o que el producto ya no esté disponible.</p>
          <Link className={buttonClass("primary")} to="/catalogo">
            Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

  const discount = getDiscountPercent(product);
  const favorite = isFavorite(product.id);
  const related = listProducts()
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const buyNow = () => {
    addItem(product.id);
    navigate("/carrito");
  };

  return (
    <div className="container">
      <nav className="breadcrumb" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <Link to="/catalogo">Catálogo</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/catalogo?category=${product.category}`}>{product.categoryLabel}</Link>
        <span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>

      <section className="product-detail">
        <div className="product-detail__gallery">
          <div className="product-detail__stage">
            <ProductMedia product={product} label={product.gallery[selectedImage]} />
          </div>
          <div className="product-detail__thumbs">
            {product.gallery.map((label, index) => (
              <button
                type="button"
                key={label}
                className={`product-detail__thumb${index === selectedImage ? " is-active" : ""}`}
                onClick={() => setSelectedImage(index)}
                aria-label={`Ver imagen ${index + 1}`}
                aria-pressed={index === selectedImage}
              >
                <ProductMedia product={product} label={label} thumb />
              </button>
            ))}
          </div>
        </div>

        <div className="product-detail__info">
          <div className="product-detail__badges">
            {discount > 0 && <Badge tone="warning">-{discount}%</Badge>}
            {product.newRelease && <Badge tone="celeste">Nuevo lanzamiento</Badge>}
            {product.bestSeller && <Badge tone="success">Más vendido</Badge>}
            <Badge tone={product.available ? "success" : "neutral"}>
              {product.available ? "Disponible" : "Sin stock"}
            </Badge>
          </div>
          <h1 className="product-detail__title">{product.name}</h1>
          <div className="product-detail__meta">
            <Rating value={product.rating} count={product.reviewCount} />
            <span>·</span>
            <span>{product.platform}</span>
            <span>·</span>
            <span>{product.region}</span>
          </div>
          <p className="product-detail__description">{product.description}</p>
          <ul className="product-detail__highlights">
            {product.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
            <li>Plataforma: {product.platform}</li>
            <li>Región de activación: {product.region}</li>
          </ul>
          <div className="product-detail__price-block">
            <Price
              value={product.price}
              previousValue={product.previousPrice}
              currency={product.currency}
              large
            />
            <span className="cart-item__meta">Precio final en {product.currency}</span>
          </div>
          <div className="product-detail__actions">
            <div className="product-detail__actions-row">
              <Button size="lg" onClick={buyNow} disabled={!product.available}>
                Comprar ahora
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => addItem(product.id)}
                disabled={!product.available}
              >
                Agregar al carrito
              </Button>
            </div>
            <Button
              variant="ghost"
              onClick={() => toggle(product.id)}
              aria-pressed={favorite}
            >
              <HeartIcon size={17} fill={favorite ? "currentColor" : "none"} />
              {favorite ? "En favoritos" : "Agregar a favoritos"}
            </Button>
          </div>
          <p className="product-detail__note">
            La entrega es manual: una vez acreditado el pago, te enviamos el código o las
            instrucciones al correo verificado de tu cuenta.
          </p>
          <div className="product-detail__specs">
            <div className="spec-row">
              <span>Categoría</span>
              <span>{product.categoryLabel}</span>
            </div>
            <div className="spec-row">
              <span>Plataforma</span>
              <span>{product.platform}</span>
            </div>
            <div className="spec-row">
              <span>Región</span>
              <span>{product.region}</span>
            </div>
            <div className="spec-row">
              <span>Disponibilidad</span>
              <span>{product.available ? `${product.stock} unidades` : "Sin stock"}</span>
            </div>
            <div className="spec-row">
              <span>Identificador</span>
              <span>{product.id.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </section>

      <ProductSection related={related} />
    </div>
  );
}

function ProductSection({ related }: { related: ReturnType<typeof listProducts> }) {
  if (related.length === 0) return null;
  return (
    <section className="section">
      <div className="section__head">
        <div>
          <p className="section__eyebrow">También te puede gustar</p>
          <h2 className="section__title">Productos relacionados</h2>
        </div>
      </div>
      <ProductGrid products={related} />
    </section>
  );
}

export { ProductPage };

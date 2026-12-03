import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { getDiscountPercent } from "../../services/catalog";
import type { Product } from "../../types/catalog";
import { Button } from "../ui/Button";
import { HeartIcon } from "../ui/icons";
import { Badge } from "../ui/Badge";
import { Price } from "../ui/Price";
import { Rating } from "../ui/Rating";
import { ProductMedia } from "./ProductMedia";

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isFavorite, toggle } = useFavorites();
  const favorite = isFavorite(product.id);
  const discount = getDiscountPercent(product);

  return (
    <article className="product-card">
      <div className="product-card__media">
        <div className="product-card__badges">
          {discount > 0 && <Badge tone="warning">-{discount}%</Badge>}
          {product.newRelease && <Badge tone="celeste">Nuevo</Badge>}
          {product.bestSeller && <Badge tone="success">Más vendido</Badge>}
          {!product.available && <Badge tone="neutral">Agotado</Badge>}
        </div>
        <button
          type="button"
          className={`icon-button product-card__favorite${favorite ? " is-active" : ""}`}
          onClick={() => toggle(product.id)}
          aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
          aria-pressed={favorite}
        >
          <HeartIcon size={19} fill={favorite ? "currentColor" : "none"} />
        </button>
        <Link to={`/producto/${product.slug}`} aria-label={`Ver ${product.name}`}>
          <ProductMedia product={product} />
        </Link>
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{product.categoryLabel}</span>
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <Link to={`/producto/${product.slug}`}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>
        <span className="cart-item__meta">
          {product.platform} · {product.region}
        </span>
        <div className="product-card__footer">
          <Price
            value={product.price}
            previousValue={product.previousPrice}
            currency={product.currency}
          />
          <Button size="sm" onClick={() => addItem(product.id)} disabled={!product.available}>
            Agregar
          </Button>
        </div>
      </div>
    </article>
  );
}

export { ProductCard };

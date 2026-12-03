import { Link } from "react-router-dom";
import { ProductMedia } from "../components/product/ProductMedia";
import { Button, buttonClass } from "../components/ui/Button";
import { TrashIcon } from "../components/ui/icons";
import { Price } from "../components/ui/Price";
import { QuantitySelector } from "../components/ui/QuantitySelector";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatPrice } from "../services/catalog";

function CartPage() {
  const { lines, subtotal, discount, total, updateQuantity, removeItem, clear } = useCart();
  const { showToast } = useToast();
  const currency = lines[0]?.product.currency ?? "ARS";

  if (lines.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>Tu carrito está vacío</h2>
          <p>Explorá el catálogo y agregá juegos, membresías o gift cards para empezar.</p>
          <Link className={buttonClass("primary")} to="/catalogo">
            Ir al catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-intro">
        <p className="section__eyebrow">Tu selección</p>
        <h1>Carrito de compras</h1>
        <p>Revisá los productos antes de continuar. Los precios se confirman al crear el pedido.</p>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {lines.map(({ product, quantity }) => (
            <article className="cart-item" key={product.id}>
              <Link to={`/producto/${product.slug}`} aria-label={`Ver ${product.name}`}>
                <ProductMedia product={product} thumb />
              </Link>
              <div className="cart-item__info">
                <Link to={`/producto/${product.slug}`} className="cart-item__name">
                  {product.name}
                </Link>
                <span className="cart-item__meta">
                  {product.platform} · {product.region}
                </span>
                <Price
                  value={product.price}
                  previousValue={product.previousPrice}
                  currency={product.currency}
                />
              </div>
              <div className="cart-item__controls">
                <QuantitySelector
                  value={quantity}
                  max={product.quantityEnabled ? 10 : 1}
                  onChange={(value) => updateQuantity(product.id, value)}
                  disabled={!product.quantityEnabled}
                />
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => removeItem(product.id)}
                  aria-label={`Quitar ${product.name} del carrito`}
                >
                  <TrashIcon size={18} />
                </button>
              </div>
            </article>
          ))}
          <Button variant="ghost" onClick={clear}>
            Vaciar carrito
          </Button>
        </div>

        <aside className="cart-summary">
          <h2 className="cart-summary__title">Resumen de compra</h2>
          <div className="cart-summary__row">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal, currency)}</strong>
          </div>
          <div className="cart-summary__row">
            <span>Descuentos</span>
            <strong>- {formatPrice(discount, currency)}</strong>
          </div>
          <div className="cart-summary__row cart-summary__row--total">
            <span>Total</span>
            <strong>{formatPrice(total, currency)}</strong>
          </div>
          <Button
            size="lg"
            fullWidth
            onClick={() =>
              showToast("El checkout estará disponible en la Etapa 4", "info")
            }
          >
            Finalizar compra
          </Button>
          <p className="cart-summary__note">
            El pago y la entrega se procesan en etapas posteriores del proyecto.
          </p>
        </aside>
      </div>
    </div>
  );
}

export { CartPage };

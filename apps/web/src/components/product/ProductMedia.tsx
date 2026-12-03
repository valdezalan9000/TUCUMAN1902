import type { CSSProperties } from "react";
import type { Product } from "../../types/catalog";

interface ProductMediaProps {
  product: Product;
  label?: string;
  thumb?: boolean;
}

function ProductMedia({ product, label, thumb = false }: ProductMediaProps) {
  const style = { "--media-accent": product.accent } as CSSProperties;

  return (
    <div className={`product-media${thumb ? " product-media--thumb" : ""}`} style={style}>
      <span className="product-media__glow" />
      <span className="product-media__mark">{label ?? product.platformShort}</span>
    </div>
  );
}

export { ProductMedia };

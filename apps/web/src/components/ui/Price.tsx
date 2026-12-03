import { formatPrice } from "../../services/catalog";
import type { Currency } from "../../types/catalog";

interface PriceProps {
  value: number;
  previousValue?: number;
  currency: Currency;
  large?: boolean;
}

function Price({ value, previousValue, currency, large = false }: PriceProps) {
  const saving = previousValue && previousValue > value ? previousValue - value : 0;

  return (
    <span className={`price${large ? " price--large" : ""}`}>
      <span className="price__current">{formatPrice(value, currency)}</span>
      {saving > 0 && (
        <>
          <span className="price__previous">{formatPrice(previousValue!, currency)}</span>
          <span className="price__saving">Ahorrás {formatPrice(saving, currency)}</span>
        </>
      )}
    </span>
  );
}

export { Price };

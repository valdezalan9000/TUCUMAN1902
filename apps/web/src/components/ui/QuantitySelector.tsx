interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  max?: number;
  disabled?: boolean;
}

function QuantitySelector({
  value,
  onChange,
  max = 10,
  disabled = false,
}: QuantitySelectorProps) {
  return (
    <div className="quantity">
      <button
        type="button"
        className="quantity__button"
        onClick={() => onChange(value - 1)}
        disabled={disabled || value <= 1}
        aria-label="Disminuir cantidad"
      >
        −
      </button>
      <span className="quantity__value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="quantity__button"
        onClick={() => onChange(value + 1)}
        disabled={disabled || value >= max}
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </div>
  );
}

export { QuantitySelector };

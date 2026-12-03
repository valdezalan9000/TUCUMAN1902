function Rating({ value, count }: { value: number; count?: number }) {
  const rounded = Math.round(value);

  return (
    <span
      className="rating"
      aria-label={`Calificación ${value.toFixed(1)} de 5`}
      title={`${value.toFixed(1)} de 5`}
    >
      <span className="rating__stars" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <svg
            className={`rating__star${index < rounded ? "" : " rating__star--empty"}`}
            key={index}
            viewBox="0 0 24 24"
            fill={index < rounded ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="m12 3.2 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.7l6.1-.9L12 3.2Z" />
          </svg>
        ))}
      </span>
      <span className="rating__count">
        {value.toFixed(1)}
        {count !== undefined && ` (${count})`}
      </span>
    </span>
  );
}

export { Rating };

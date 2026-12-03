import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Button, buttonClass } from "../ui/Button";
import { ChevronLeftIcon, ChevronRightIcon } from "../ui/icons";

const slides = [
  {
    eyebrow: "Estrenos de temporada",
    title: "Los juegos que querés, hoy",
    description:
      "PlayStation, Xbox, PC, Steam y Nintendo con entrega digital guiada y atención personalizada.",
    cta: "Ver lanzamientos",
    to: "/catalogo?sort=newest",
    accent: "#00A7E0",
  },
  {
    eyebrow: "Ofertas de la semana",
    title: "Más juegos, menos precio",
    description:
      "Descuentos seleccionados en juegos, membresías y gift cards por tiempo limitado.",
    cta: "Ver ofertas",
    to: "/ofertas",
    accent: "#7FD4F5",
  },
  {
    eyebrow: "Entretenimiento completo",
    title: "Membresías sin complicaciones",
    description:
      "Game Pass, Netflix, Spotify, Disney+, Max y mucho más en un solo lugar.",
    cta: "Explorar membresías",
    to: "/catalogo?category=membresias",
    accent: "#1E88E5",
  },
];

function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[index];
  const style = { "--slide-accent": slide.accent } as CSSProperties;

  return (
    <section className="carousel" aria-roledescription="carrusel" aria-label="Promociones de ALMARX STORE">
      <div className="carousel__slide" style={style} aria-live="polite">
        <div className="carousel__content">
          <span className="carousel__eyebrow">{slide.eyebrow}</span>
          <h1 className="carousel__title">{slide.title}</h1>
          <p className="carousel__description">{slide.description}</p>
          <div className="carousel__actions">
            <Link className={buttonClass("primary", "lg")} to={slide.to}>
              {slide.cta}
            </Link>
            <Link className={buttonClass("secondary", "lg")} to="/categorias">
              Ver categorías
            </Link>
          </div>
        </div>
      </div>
      <div className="carousel__dots">
        {slides.map((item, slideIndex) => (
          <button
            type="button"
            key={item.title}
            className={`carousel__dot${slideIndex === index ? " is-active" : ""}`}
            onClick={() => setIndex(slideIndex)}
            aria-label={`Ir a la promoción ${slideIndex + 1}`}
            aria-current={slideIndex === index}
          />
        ))}
      </div>
      <div className="carousel__nav">
        <button
          type="button"
          className="carousel__arrow"
          onClick={() => setIndex((current) => (current - 1 + slides.length) % slides.length)}
          aria-label="Promoción anterior"
        >
          <ChevronLeftIcon size={18} />
        </button>
        <button
          type="button"
          className="carousel__arrow"
          onClick={() => setIndex((current) => (current + 1) % slides.length)}
          aria-label="Promoción siguiente"
        >
          <ChevronRightIcon size={18} />
        </button>
      </div>
    </section>
  );
}

export { HeroCarousel };

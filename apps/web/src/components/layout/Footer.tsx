import { Link } from "react-router-dom";
import { useSettings } from "../../context/SettingsContext";

function Footer() {
  const { storeName, supportEmail } = useSettings();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/">
              <span className="brand__mark">AX</span>
              <span className="brand__name">
                ALMARX <span>STORE</span>
              </span>
            </Link>
            <p>
              Productos digitales para jugadores y fans de la tecnología. Comprá con
              tranquilidad y recibí tus códigos en tu correo verificado.
            </p>
          </div>
          <div className="footer-column">
            <h3>Tienda</h3>
            <ul>
              <li><Link to="/catalogo">Catálogo</Link></li>
              <li><Link to="/ofertas">Ofertas</Link></li>
              <li><Link to="/categorias">Categorías</Link></li>
              <li><Link to="/favoritos">Favoritos</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Ayuda</h3>
            <ul>
              <li><Link to="/carrito">Mi carrito</Link></li>
              <li><a href={`mailto:${supportEmail}`}>Contacto</a></li>
              <li><Link to="/login">Mi cuenta</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Medios de pago</h3>
            <div className="footer-payments">
              <span>Mercado Pago</span>
              <span>Tarjetas</span>
              <span>Transferencia</span>
            </div>
            <p style={{ marginTop: 14, color: "var(--color-muted)", fontSize: 12 }}>
              Disponibilidad según país y configuración de la tienda.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {storeName}. Todos los derechos reservados.</span>
          <span>Comercio digital · Argentina</span>
        </div>
      </div>
    </footer>
  );
}

export { Footer };

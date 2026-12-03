import { Link } from "react-router-dom";
import { buttonClass } from "../components/ui/Button";

function NotFoundPage() {
  return (
    <div className="container">
      <div className="empty-state">
        <p className="section__eyebrow">Error 404</p>
        <h2>Página no encontrada</h2>
        <p>El enlace no existe o fue movido. Volvé al inicio para seguir explorando.</p>
        <Link className={buttonClass("primary")} to="/">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

export { NotFoundPage };

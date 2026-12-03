import { Link } from "react-router-dom";
import { buttonClass } from "../../components/ui/Button";
import { PackageIcon } from "../../components/ui/icons";

function PurchasesPage() {
  return (
    <div className="account-card">
      <div className="account-card__head">
        <span className="account-avatar account-avatar--icon" aria-hidden="true">
          <PackageIcon size={22} />
        </span>
        <div>
          <h2>Mis compras</h2>
          <p>Acá vas a ver el historial de tus pedidos.</p>
        </div>
      </div>

      <div className="empty-state account-empty">
        <h2>Todavía no tenés compras</h2>
        <p>
          Cuando finalices tu primera compra, vas a poder seguir el estado y
          descargar tus códigos desde esta sección.
        </p>
        <div className="account-empty__actions">
          <Link className={buttonClass("primary")} to="/catalogo">
            Explorar catálogo
          </Link>
          <Link className={buttonClass("ghost")} to="/carrito">
            Ver mi carrito
          </Link>
        </div>
      </div>
    </div>
  );
}

export { PurchasesPage };

import { NavLink, Outlet } from "react-router-dom";
import { PackageIcon, ShieldIcon, UserIcon } from "../../components/ui/icons";

const tabs = [
  { to: "/cuenta/perfil", label: "Mi perfil", icon: UserIcon, end: true },
  { to: "/cuenta/compras", label: "Mis compras", icon: PackageIcon, end: false },
  { to: "/cuenta/seguridad", label: "Seguridad", icon: ShieldIcon, end: false },
];

function AccountLayout() {
  return (
    <div className="container">
      <div className="page-intro">
        <p className="section__eyebrow">Mi cuenta</p>
        <h1>Mi cuenta</h1>
        <p>Administrá tus datos, tu seguridad y el historial de compras.</p>
      </div>

      <div className="account-layout">
        <nav className="account-nav" aria-label="Secciones de la cuenta">
          {tabs.map(({ to, label, icon: IconComponent, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `account-nav__link${isActive ? " is-active" : ""}`
              }
            >
              <IconComponent size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="account-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export { AccountLayout };

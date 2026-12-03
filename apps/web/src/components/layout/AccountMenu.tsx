import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { capitalize, getInitials } from "../../services/format";
import {
  CartIcon,
  ChevronDownIcon,
  HeartIcon,
  LogoutIcon,
  PackageIcon,
  SettingsIcon,
  ShieldIcon,
  UserIcon,
} from "../ui/icons";

const links = [
  { to: "/cuenta/perfil", label: "Mi perfil", icon: UserIcon },
  { to: "/cuenta/compras", label: "Mis compras", icon: PackageIcon },
  { to: "/favoritos", label: "Mis favoritos", icon: HeartIcon },
  { to: "/carrito", label: "Mi carrito", icon: CartIcon },
  { to: "/cuenta/seguridad", label: "Seguridad", icon: ShieldIcon },
];

function AccountMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!user) return null;

  const initials = getInitials(user.name, user.lastname);

  return (
    <div className="account-menu" ref={containerRef}>
      <button
        type="button"
        className={`account-menu__trigger${open ? " is-open" : ""}`}
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Abrir menú de cuenta"
      >
        <span className="account-menu__avatar" aria-hidden="true">
          {initials}
        </span>
        <span className="account-menu__greeting">
          <span className="account-menu__hello">Hola,</span>
          <span className="account-menu__name">{capitalize(user.name)}</span>
        </span>
        <span className="account-menu__gear" aria-hidden="true">
          <SettingsIcon size={16} />
        </span>
        <span className="account-menu__chevron" aria-hidden="true">
          <ChevronDownIcon size={14} />
        </span>
      </button>

      {open && (
        <div className="account-menu__panel" role="menu">
          <div className="account-menu__header">
            <span className="account-menu__avatar account-menu__avatar--lg" aria-hidden="true">
              {initials}
            </span>
            <div className="account-menu__identity">
              <strong>
                {capitalize(user.name)} {capitalize(user.lastname)}
              </strong>
              <span>{user.email}</span>
            </div>
          </div>

          <div className="account-menu__links">
            {links.map(({ to, label, icon: IconComponent }) => (
              <NavLink
                key={to}
                to={to}
                role="menuitem"
                className={({ isActive }) =>
                  `account-menu__link${isActive ? " is-active" : ""}`
                }
              >
                <IconComponent size={17} />
                {label}
              </NavLink>
            ))}
          </div>

          <button
            type="button"
            role="menuitem"
            className="account-menu__logout"
            onClick={() => {
              logout();
              setOpen(false);
            }}
          >
            <LogoutIcon size={17} />
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}

export { AccountMenu };

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { searchSchema, type SearchDTO } from "@almarx/shared";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { useSettings } from "../../context/SettingsContext";
import { capitalize } from "../../services/format";
import { CartIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "../ui/icons";
import { AccountMenu } from "./AccountMenu";

const links = [
  { to: "/", label: "Inicio", end: true },
  { to: "/ofertas", label: "Ofertas", end: false },
  { to: "/categorias", label: "Categorías", end: false },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { storeName } = useSettings();
  const { count } = useCart();
  const { ids } = useFavorites();
  const { user, logout } = useAuth();
  const queryFromUrl = searchParams.get("q") ?? "";
  const { register, handleSubmit, reset } = useForm<SearchDTO>({
    resolver: zodResolver(searchSchema),
    defaultValues: { query: queryFromUrl },
  });

  useEffect(() => {
    reset({ query: queryFromUrl });
  }, [queryFromUrl, reset]);

  const onSearch = handleSubmit(({ query }) => {
    const target = query.trim()
      ? `/catalogo?q=${encodeURIComponent(query.trim())}`
      : "/catalogo";
    navigate(target);
    setMobileOpen(false);
  });

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" to="/" aria-label={`${storeName} - Inicio`}>
          <span className="brand__mark">AX</span>
          <span className="brand__name">
            ALMARX <span>STORE</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Navegación principal">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <form className="header-search" onSubmit={onSearch} role="search">
          <div className="header-search__field">
            <SearchIcon size={17} />
            <input
              type="search"
              placeholder="Buscar juegos, membresías, gift cards..."
              aria-label="Buscar productos"
              {...register("query")}
            />
          </div>
        </form>

        <div className="nav-actions">
          <Link className="icon-button" to="/favoritos" aria-label="Ver favoritos">
            <HeartIcon size={19} />
            {ids.length > 0 && <span className="icon-button__count">{ids.length}</span>}
          </Link>
          <Link className="icon-button" to="/carrito" aria-label="Ver carrito">
            <CartIcon size={19} />
            {count > 0 && <span className="icon-button__count">{count}</span>}
          </Link>
          {user ? (
            <AccountMenu />
          ) : (
            <Link className="icon-button" to="/login" aria-label="Ingresar a mi cuenta">
              <UserIcon size={19} />
            </Link>
          )}
          <button
            type="button"
            className="icon-button menu-toggle"
            onClick={() => setMobileOpen((current) => !current)}
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
          >
            <MenuIcon size={20} />
          </button>
        </div>

        <div className="mobile-panel" hidden={!mobileOpen}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} onClick={() => setMobileOpen(false)}>
              {link.label}
            </NavLink>
          ))}
          <Link to="/catalogo" onClick={() => setMobileOpen(false)}>
            Catálogo completo
          </Link>
          <Link to="/favoritos" onClick={() => setMobileOpen(false)}>
            Favoritos
          </Link>
          <Link to="/carrito" onClick={() => setMobileOpen(false)}>
            Carrito
          </Link>
          {user ? (
            <>
              <div className="mobile-account">
                <strong>Hola, {capitalize(user.name)}</strong>
                <span>{user.email}</span>
              </div>
              <NavLink to="/cuenta/perfil" onClick={() => setMobileOpen(false)}>
                Mi perfil
              </NavLink>
              <NavLink to="/cuenta/compras" onClick={() => setMobileOpen(false)}>
                Mis compras
              </NavLink>
              <NavLink to="/cuenta/seguridad" onClick={() => setMobileOpen(false)}>
                Seguridad
              </NavLink>
              <button
                type="button"
                className="mobile-panel__logout"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                Ingresar
              </Link>
              <Link to="/registro" onClick={() => setMobileOpen(false)}>
                Crear cuenta
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export { Navbar };

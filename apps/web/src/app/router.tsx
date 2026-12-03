import { Navigate, Route, Routes } from "react-router-dom";
import { RequireAuth } from "../components/auth/RequireAuth";
import { Layout } from "../components/layout/Layout";
import { AccountLayout } from "../pages/account/AccountLayout";
import { ProfilePage } from "../pages/account/ProfilePage";
import { PurchasesPage } from "../pages/account/PurchasesPage";
import { SecurityPage } from "../pages/account/SecurityPage";
import { CartPage } from "../pages/CartPage";
import { CatalogPage } from "../pages/CatalogPage";
import { CategoriesPage } from "../pages/CategoriesPage";
import { FavoritesPage } from "../pages/FavoritesPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { ProductPage } from "../pages/ProductPage";
import { RegisterPage } from "../pages/RegisterPage";

const OFFERS_PRESET = { onlyOffers: true };

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="catalogo" element={<CatalogPage />} />
        <Route
          path="ofertas"
          element={
            <CatalogPage
              preset={OFFERS_PRESET}
              title="Ofertas"
              subtitle="Productos con precio especial por tiempo limitado."
              wide
            />
          }
        />
        <Route path="categorias" element={<CategoriesPage />} />
        <Route path="producto/:slug" element={<ProductPage />} />
        <Route path="carrito" element={<CartPage />} />
        <Route path="favoritos" element={<FavoritesPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="registro" element={<RegisterPage />} />
        <Route element={<RequireAuth />}>
          <Route path="cuenta" element={<AccountLayout />}>
            <Route index element={<Navigate to="perfil" replace />} />
            <Route path="perfil" element={<ProfilePage />} />
            <Route path="compras" element={<PurchasesPage />} />
            <Route path="seguridad" element={<SecurityPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export { AppRoutes };

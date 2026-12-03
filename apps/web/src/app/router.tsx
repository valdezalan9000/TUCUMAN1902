import { Route, Routes } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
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
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export { AppRoutes };

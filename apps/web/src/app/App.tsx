import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "../context/CartContext";
import { FavoritesProvider } from "../context/FavoritesContext";
import { SettingsProvider } from "../context/SettingsContext";
import { ToastProvider } from "../context/ToastContext";
import { AppRoutes } from "./router";

function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <ToastProvider>
          <CartProvider>
            <FavoritesProvider>
              <AppRoutes />
            </FavoritesProvider>
          </CartProvider>
        </ToastProvider>
      </SettingsProvider>
    </BrowserRouter>
  );
}

export default App;

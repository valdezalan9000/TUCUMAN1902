import { createContext, useContext, useMemo, type ReactNode } from "react";

interface SettingsContextValue {
  storeName: string;
  supportEmail: string;
  currency: "ARS" | "USD";
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

const value: SettingsContextValue = {
  storeName: "ALMARX STORE",
  supportEmail: "hola@almarxstore.com.ar",
  currency: "ARS",
};

function SettingsProvider({ children }: { children: ReactNode }) {
  const settings = useMemo(() => value, []);
  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings debe usarse dentro de SettingsProvider");
  return context;
}

export { SettingsProvider, useSettings };

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { localAuthService } from "../services/localAuth";
import { readStorage, writeStorage } from "../services/storage";
import type { AuthUser, LoginPayload, RegisterPayload } from "../types/auth";

type AuthStatus = "loading" | "authenticated" | "anonymous";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  status: AuthStatus;
  login: (payload: LoginPayload) => Promise<AuthUser>;
  register: (payload: RegisterPayload) => Promise<AuthUser>;
  logout: () => void;
}

const TOKEN_KEY = "auth-token";
const USER_KEY = "auth-user";

const AuthContext = createContext<AuthContextValue | null>(null);

function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    readStorage<string | null>(TOKEN_KEY, null),
  );
  const [user, setUser] = useState<AuthUser | null>(() =>
    readStorage<AuthUser | null>(USER_KEY, null),
  );
  const [status, setStatus] = useState<AuthStatus>(token ? "loading" : "anonymous");

  useEffect(() => {
    if (!token) {
      setStatus("anonymous");
      return;
    }

    let active = true;
    setStatus("loading");

    localAuthService
      .getProfile(token)
      .then((profile) => {
        if (!active) return;
        setUser(profile);
        writeStorage(USER_KEY, profile);
        setStatus("authenticated");
      })
      .catch(() => {
        if (!active) return;
        setToken(null);
        setUser(null);
        writeStorage(TOKEN_KEY, null);
        writeStorage(USER_KEY, null);
        setStatus("anonymous");
      });

    return () => {
      active = false;
    };
  }, [token]);

  const persistSession = useCallback((nextToken: string, nextUser: AuthUser) => {
    setToken(nextToken);
    setUser(nextUser);
    setStatus("authenticated");
    writeStorage(TOKEN_KEY, nextToken);
    writeStorage(USER_KEY, nextUser);
  }, []);

  const login = useCallback(
    async (payload: LoginPayload) => {
      const result = await localAuthService.login(payload);
      persistSession(result.token, result.user);
      return result.user;
    },
    [persistSession],
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      const result = await localAuthService.register(payload);
      persistSession(result.token, result.user);
      return result.user;
    },
    [persistSession],
  );

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    setStatus("anonymous");
    writeStorage(TOKEN_KEY, null);
    writeStorage(USER_KEY, null);
  }, []);

  const value = useMemo(
    () => ({ user, token, status, login, register, logout }),
    [user, token, status, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
}

export { AuthProvider, useAuth, type AuthStatus };

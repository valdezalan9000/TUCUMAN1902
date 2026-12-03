import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginDTO } from "@almarx/shared";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

function LoginPage() {
  const { login, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDTO>({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    if (user) navigate(from, { replace: true });
  }, [user, navigate, from]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await login(values);
      showToast("¡Bienvenido de nuevo!", "success");
      navigate(from, { replace: true });
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "No se pudo iniciar sesión",
        "error",
      );
    }
  });

  return (
    <div className="container">
      <div className="auth-card">
        <div className="auth-card__head">
          <p className="section__eyebrow">Mi cuenta</p>
          <h1>Ingresar a ALMARX</h1>
          <p>Accedé a tus compras, favoritos y productos digitales.</p>
        </div>
        <form className="auth-card__form" onSubmit={onSubmit} noValidate>
          <Input
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            placeholder="vos@ejemplo.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            placeholder="Mínimo 8 caracteres"
            error={errors.password?.message}
            {...register("password")}
          />
          <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
            {isSubmitting ? "Ingresando..." : "Ingresar"}
          </Button>
        </form>
        <p className="auth-card__footer">
          ¿No tenés cuenta? <Link to="/registro">Crear cuenta</Link>
        </p>
      </div>
    </div>
  );
}

export { LoginPage };

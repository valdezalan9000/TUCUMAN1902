import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterDTO } from "@almarx/shared";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

function RegisterPage() {
  const { register: registerUser, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDTO>({ resolver: zodResolver(registerSchema) });

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  const onSubmit = handleSubmit(async ({ name, lastname, email, password }) => {
    try {
      await registerUser({ name, lastname, email, password });
      showToast("Tu cuenta fue creada. ¡Bienvenido a ALMARX!", "success");
      navigate("/", { replace: true });
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "No se pudo crear la cuenta",
        "error",
      );
    }
  });

  return (
    <div className="container">
      <div className="auth-card">
        <div className="auth-card__head">
          <p className="section__eyebrow">Crear cuenta</p>
          <h1>Registrate en ALMARX</h1>
          <p>Guardá tus favoritos, seguí tus compras y accedé a beneficios.</p>
        </div>
        <form className="auth-card__form" onSubmit={onSubmit} noValidate>
          <div className="auth-card__row">
            <Input
              label="Nombre"
              autoComplete="given-name"
              placeholder="Tu nombre"
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="Apellido"
              autoComplete="family-name"
              placeholder="Tu apellido"
              error={errors.lastname?.message}
              {...register("lastname")}
            />
          </div>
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
            autoComplete="new-password"
            placeholder="Mínimo 8 caracteres"
            error={errors.password?.message}
            {...register("password")}
          />
          <Input
            label="Confirmar contraseña"
            type="password"
            autoComplete="new-password"
            placeholder="Repetí tu contraseña"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
          <Button type="submit" size="lg" fullWidth disabled={isSubmitting}>
            {isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
          </Button>
        </form>
        <p className="auth-card__footer">
          ¿Ya tenés cuenta? <Link to="/login">Ingresar</Link>
        </p>
      </div>
    </div>
  );
}

export { RegisterPage };

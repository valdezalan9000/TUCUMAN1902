import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useToast } from "../context/ToastContext";

const loginSchema = z.object({
  email: z.string().min(1, "Ingresá tu correo").email("Ingresá un correo válido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

type LoginValues = z.infer<typeof loginSchema>;

function LoginPage() {
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = handleSubmit(() => {
    showToast("El acceso con usuario estará disponible en la Etapa 3", "info");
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
          <Button type="submit" size="lg" fullWidth>
            Ingresar
          </Button>
        </form>
        <p className="auth-card__footer">
          El registro y la verificación por correo se habilitan en la Etapa 3.
        </p>
      </div>
    </div>
  );
}

export { LoginPage };

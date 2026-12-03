import { zodResolver } from "@hookform/resolvers/zod";
import { changePasswordSchema, type ChangePasswordDTO } from "@almarx/shared";
import { useForm } from "react-hook-form";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { ShieldIcon } from "../../components/ui/icons";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

function SecurityPage() {
  const { changePassword } = useAuth();
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordDTO>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = handleSubmit(async ({ currentPassword, newPassword }) => {
    try {
      await changePassword({ currentPassword, newPassword });
      reset();
      showToast("Contraseña actualizada correctamente", "success");
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "No se pudo cambiar la contraseña",
        "error",
      );
    }
  });

  return (
    <div className="account-card">
      <div className="account-card__head">
        <span className="account-avatar account-avatar--icon" aria-hidden="true">
          <ShieldIcon size={22} />
        </span>
        <div>
          <h2>Seguridad</h2>
          <p>Cambiá tu contraseña para mantener tu cuenta protegida.</p>
        </div>
      </div>

      <form className="auth-card__form" onSubmit={onSubmit} noValidate>
        <Input
          label="Contraseña actual"
          type="password"
          autoComplete="current-password"
          error={errors.currentPassword?.message}
          {...register("currentPassword")}
        />
        <Input
          label="Nueva contraseña"
          type="password"
          autoComplete="new-password"
          placeholder="Mínimo 8 caracteres"
          error={errors.newPassword?.message}
          {...register("newPassword")}
        />
        <Input
          label="Confirmar nueva contraseña"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <div className="account-actions">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Actualizando..." : "Actualizar contraseña"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export { SecurityPage };

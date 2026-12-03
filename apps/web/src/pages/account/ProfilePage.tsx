import { zodResolver } from "@hookform/resolvers/zod";
import { updateProfileSchema, type UpdateProfileDTO } from "@almarx/shared";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { capitalize, getInitials } from "../../services/format";

function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UpdateProfileDTO>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: user?.name ?? "",
      lastname: user?.lastname ?? "",
      email: user?.email ?? "",
    },
  });

  useEffect(() => {
    if (!user) return;
    reset({ name: user.name, lastname: user.lastname, email: user.email });
  }, [user, reset]);

  if (!user) return null;

  const onSubmit = handleSubmit(async (values) => {
    try {
      const profile = await updateProfile(values);
      reset({
        name: profile.name,
        lastname: profile.lastname,
        email: profile.email,
      });
      showToast("Perfil actualizado correctamente", "success");
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "No se pudo actualizar el perfil",
        "error",
      );
    }
  });

  return (
    <div className="account-card">
      <div className="account-card__head">
        <span className="account-avatar" aria-hidden="true">
          {getInitials(user.name, user.lastname)}
        </span>
        <div>
          <h2>
            {capitalize(user.name)} {capitalize(user.lastname)}
          </h2>
          <p>{user.email}</p>
        </div>
      </div>

      <form className="auth-card__form" onSubmit={onSubmit} noValidate>
        <div className="auth-card__row">
          <Input
            label="Nombre"
            autoComplete="given-name"
            error={errors.name?.message}
            {...register("name")}
          />
          <Input
            label="Apellido"
            autoComplete="family-name"
            error={errors.lastname?.message}
            {...register("lastname")}
          />
        </div>
        <Input
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <div className="account-actions">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Guardando..." : "Guardar cambios"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export { ProfilePage };

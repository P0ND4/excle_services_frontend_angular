import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "El correo es requerido").email("Correo electrónico inválido"),
  password: z.string().min(1, "La contraseña es requerida"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    firstName: z.string().min(1, "El nombre es requerido").trim(),
    lastName: z.string().min(1, "El apellido es requerido").trim(),
    email: z.string().min(1, "El correo es requerido").email("Correo electrónico inválido"),
    userType: z.enum(["natural", "empresa"]),
    companyName: z.string().optional().default(""),
    companyNIT: z.string().optional().default(""),
    companyAddress: z.string().optional().default(""),
    companyPhone: z.string().optional().default(""),
    password: z.string().min(1, "La contraseña es requerida").min(8, "La contraseña debe tener al menos 8 caracteres"),
    acceptTerms: z.boolean().refine((val) => val === true, "Debes aceptar los términos y condiciones"),
  })
  .refine(
    (data) => {
      if (data.userType === "empresa") {
        return (data.companyName?.trim() ?? "") !== "";
      }
      return true;
    },
    {
      message: "El nombre de la empresa es requerido",
      path: ["companyName"],
    },
  )
  .refine(
    (data) => {
      if (data.userType === "empresa") {
        return (data.companyNIT?.trim() ?? "") !== "";
      }
      return true;
    },
    {
      message: "El RIF es requerido",
      path: ["companyNIT"],
    },
  )
  .refine(
    (data) => {
      if (data.userType === "empresa") {
        return (data.companyAddress?.trim() ?? "") !== "";
      }
      return true;
    },
    {
      message: "La dirección es requerida",
      path: ["companyAddress"],
    },
  )
  .refine(
    (data) => {
      if (data.userType === "empresa") {
        return (data.companyPhone?.trim() ?? "") !== "";
      }
      return true;
    },
    {
      message: "El teléfono es requerido",
      path: ["companyPhone"],
    },
  );

export type RegisterFormData = z.infer<typeof registerSchema>;

export const verifyEmailSchema = z.object({
  email: z.string().min(1, "El correo es requerido").email("Correo electrónico inválido"),
  code: z.string().min(6, "El código debe tener al menos 6 caracteres"),
});

export type VerifyEmailFormData = z.infer<typeof verifyEmailSchema>;

export const passwordResetSchema = z.object({
  email: z.string().min(1, "El correo es requerido").email("Correo electrónico inválido"),
});

export type PasswordResetFormData = z.infer<typeof passwordResetSchema>;

export const resetPasswordSchema = z.object({
  email: z.string().min(1, "El correo es requerido").email("Correo electrónico inválido"),
  code: z.string().min(6, "El código debe tener al menos 6 caracteres"),
  newPassword: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

import { z } from 'zod';

export const createTokenSchema = z.object({
  userId: z
    .number()
    .positive('El ID de usuario debe ser positivo'),
  name: z
    .string()
    .min(1, 'El nombre del token es requerido')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  token: z
    .string()
    .min(1, 'El token es requerido'),
  statusId: z
    .number()
    .positive('El estado debe ser positivo'),
});

export type CreateTokenFormData = z.infer<typeof createTokenSchema>;

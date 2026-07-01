import { z } from 'zod';

export const paymentMethodSchema = z.object({
  userId: z
    .number()
    .positive('El ID de usuario debe ser positivo'),
  paymentMethodTypeId: z
    .number()
    .positive('El tipo de método de pago debe ser positivo'),
  details: z
    .record(z.string(), z.unknown())
    .default({}),
});

export type PaymentMethodFormData = z.infer<typeof paymentMethodSchema>;

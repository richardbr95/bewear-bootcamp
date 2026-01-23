import { z } from "zod";

export const createShippingAddressSchema = z.object({
  email: z.string().email("E-mail inválido"),
  fullName: z.string().trim().min(1, "Nome completo é obrigatório"),
  cpf: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => v.length === 11, "CPF inválido"),
  phone: z.string().trim().min(1, "Celular é obrigatório"),
  cep: z.string().trim().min(1, "CEP é obrigatório"),
  address: z.string().trim().min(1, "Endereço é obrigatório"),
  numero: z.string().trim().min(1, "Número é obrigatório"),
  complemento: z.string().trim().optional(),
  bairro: z.string().trim().min(1, "Bairro é obrigatório"),
  cidade: z.string().trim().min(1, "Cidade é obrigatória"),
  estado: z.string().trim().min(1, "Estado é obrigatório"),
});

export type CreateShippingAddressSchema = z.infer<
  typeof createShippingAddressSchema
>;

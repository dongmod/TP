import { z } from "zod";

export const schema = z.object({
  email: z.string().email("Email invalide"),
  pass: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères"),
});

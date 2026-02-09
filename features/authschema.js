
import { z } from "zod";


export const RegisterSchema = z
  .object({
    // Le nom doit être une chaîne, on enlève les espaces, et il doit faire au moins 1 caractère
    name: z.string().trim().min(1, "Nom requis"),
    
    // L'email doit être une chaîne, on enlève les espaces, et doit être un email valide
    email: z.string().trim().email("Email invalide"),
    text: z.string().trim().min(5, "commentaires requis"),
    // Le mot de passe doit être une chaîne d'au moins 8 caractères
    //pass: z.string().min(8, "Min 8 caractères"),
    
    // La confirmation est juste une chaîne (on vérifie l'égalité avec refine)
    //confirm: z.string(),
  })
  // .refine() permet d'ajouter une règle qui dépend de plusieurs champs
  // Ici, on vérifie que confirm est égal à pass
  //.refine((v) => v.confirm === v.pass, {
  //  message: "Doit matcher le mot de passe", // Message d'erreur
  //  path: ["confirm"], // Indique que l'erreur doit être attachée au champ "confirm"
 // });

/**
 * Fonction qui valide des valeurs avec le schéma Zod et retourne les erreurs
 * Référence: Slide 31
 * 
 * Cette fonction prend les valeurs du formulaire, les valide avec le schéma,
 * et retourne un objet d'erreurs au même format que la validation "maison".
 * Cela permet d'utiliser Zod sans changer le reste du code.
 * 
 * @param {Object} values - Les valeurs à valider (name, email, pass, confirm)
 * @returns {Object} Un objet avec les erreurs par champ (ex: { email: "Email invalide" })
 */
export const validateZod = (values) => {
  // safeParse essaie de valider les valeurs avec le schéma
  // Retourne { success: true, data: ... } si valide
  // Retourne { success: false, error: ... } si invalide
  const r = RegisterSchema.safeParse(values);
  
  // Si c'est valide, retourne un objet vide (pas d'erreurs)
  if (r.success) return {};
  
  // Si c'est invalide, on transforme les erreurs Zod en format simple
  const e = {};
  
  // r.error.issues contient toutes les erreurs trouvées
  // Chaque issue a un path (quel champ) et un message
  for (const issue of r.error.issues) {
    // issue.path est un tableau, le premier élément est le nom du champ
    // Exemple: ["email"] pour une erreur sur le champ email
    const k = issue.path?.[0];
    
    // Si on a un champ et qu'on n'a pas déjà une erreur pour ce champ, on l'ajoute
    if (k && !e[k]) e[k] = issue.message;
  }
  
  // Retourne l'objet d'erreurs au format { champ: "message" }
  return e;
};

import { z } from "zod";
import { getSubcategoryByName } from "../services/subcategory.service.js";

export const createSubcategorySchema = z.object({
    nombre: z.string('El nombre es obligatorio')
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(50, 'El nombre debe tener como maximo 50 caracteres') 
})

.superRefine( async (data, ctx) => {
    const existSubcategoryName = await getSubcategoryByName(data.nombre);
    if (existSubcategoryName){
        ctx.addIssue({
            code: "custom",
            path: ["nombre"],
            message: "La subcategoria ya existe",
        });
    }
});
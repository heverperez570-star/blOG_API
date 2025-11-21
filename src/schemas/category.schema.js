import { z } from "zod";
import { getCategoryByName } from "../services/category.service.js";

export const createCategorySchema = z.object({
    nombre: z.string('El nombre es obligatorio')
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(50, 'El nombre debe tener como maximo 50 caracteres')

})
.superRefine( async (data, ctx) => {
    const existCategoryName = await getCategoryByName(data.nombre);
    if (existCategoryName){
        ctx.addIssue({
            code: "custom",
            path: ["nombre"],
            message: "La categoria ya existe",
        });
    }
});
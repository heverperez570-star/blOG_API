import { z } from 'zod';
import { existUser } from '../services/user.service.js';
import { existCategory } from '../services/category.service.js';
import { existSubcategory } from '../services/subcategory.service.js';

export const createBlogSchema = z.object({
    titulo: z.string('El titulo es obligario')
    .min(3, 'El titulo debe tener al menos 3 caracteres'),

    contenido: z.string('El contenido es obligatorio')
    .min(150, 'El contenido debe tener al menos 150 caracteres'),


    id_usuario: z
    .coerce
    .number('El usuario es obligatorio')
    .int('El usuario no tiene un formato valido'),

    id_categoria: z
    .number('La categoria es obligatoria')
    .int('La categoria no tiene un formato valido'),

    id_subcategoria: z
    .number('La subcategoria es obligatoria')
    .int('La subcategoria no tiene un formato valido')

})
.superRefine( async (data, ctx) => {
    const userExists = await existUser(data.id_usuario);
    if (!userExists){
        ctx.addIssue({
            code: "custom",
            message: "El usuario no existe",
            path: ['id_usuario']
        });
    }

    const categoryExists = await existCategory(data.id_categoria);
    if (!categoryExists){
        ctx.addIssue({
            code: "custom",
            message: "La categoria no existe",
            path: ['id_categoria']
        });
    }

    const subcategoriaExist = await existSubcategory(data.id_subcategoria);
    if (!subcategoriaExist){
        ctx.addIssue({
            code: "custom",
            message: "La subcategoria no existe",
            path: ['id_subcategoria']
        });
    }
});
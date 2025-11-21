import { z } from "zod";
import { existComment } from "../services/comment.service.js";

export const existCommentSchema = z.object({
    blog_id: z.string('El blog es obligatorio')
    .min(1, 'El contenido debe contener 1 caracter'),

    usuario_id: z.string('El usuario es obligatorio')
    .min(3, 'El contenido debe contener 3 caracteres'),

    contenido: z.string('El contenido es obligatorio')
    .min(1, 'El contenido no puede estar vacio')
    .max(500, 'El contenido debe tener como maximo 500 caracteres'),
})
.superRefine(async (data, ctx) => {
    const exist = await existComment(data.id);
    if (exist) {
        ctx.addIssue({
            code: "custom",
            path: ["id"],
            message: "El comentario ya existe",
        });
    }
});
import { z } from "zod";
import { favoriteExistsShema } from "../services/favorite.service.js";

export const favoriteShema = z.object({
    usuario_id: z.string('El usuario es obligatorio')
    .min(1, 'El usuario debe contener 1 caracter'),

    blog_id: z.string('El blog es obligatorio')
    .min(1, 'El blog debe contener 1 caracter'),

    commment_id: z.string('El comentario es obligatorio')
    .min(1, 'El comentario debe contener 1 caracter'),
})
.superRefine(async (data, ctx) => {
    const exist = await favoriteExistsShema(data.id);
    if (exist) {
        ctx.addIssue({
            code: "custom",
            path: ["id"],
            message: "El favorito ya existe",
        });
    }
});
import z from "zod";
import { getUsuarioByEmail } from "../services/user.service.js";

export const createUsuarioSchema = z.object({
    nombre: z.string('El nombre es obligatorio')
    .min(3, 'El nombre debe tener al menos 3 caracteres'),

    email: z.string('El email es obligatorio')
    .email('El email no tiene un formato valido')
    .min(5, 'El email debe tener al menos 5 caracteres'),

    password: z.string('La contraseña es obligatoria')
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .max(20, 'La contraseña debe tener como maximo 20 caracteres')
    .regex(/[a-z]/, 'La contraseña debe contener al menos una letra minuscula')
    .regex(/[A-Z]/, 'La contraseña debe contener al menos una letra mayuscula')
    .regex(/[0-9]/, 'La contraseña debe contener al menos un numero')
    .regex(/[!@#$&%*()_?']/, "La contraseña debe contener al menos un caracter especial"),//todos los caracteres especiales

    confirmPassword: z.string('La confirmacion de la contraseña es obligatoria')
})
.superRefine( async (data, ctx) => {
    if (data.password.includes(data.nombre)){
        ctx.addIssue({
            code: "custom",
            path: ["password"],
            message: "La contraseña no puede contener el nombre"
    });
}
    if (data.password !== data.confirmPassword){
        ctx.addIssue({
            code: "custom",
            path: ["confirmPassword","password"],
            message: "La contraseña no coinciden"
        });
    }
    const usuarioExists = await getUsuarioByEmail(data.email);
    if (usuarioExists){
        ctx.addIssue({
            code: "custom",
            path: ["email"],
            message: "El email ya está registrado"
        });
    }
});

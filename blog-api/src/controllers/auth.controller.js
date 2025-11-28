import jwt from 'jsonwebtoken';
import { verifyPassword } from  '../services/user.service.js';
import { saveToken } from '../models/token.models.js';
import { deleteToken } from '../models/token.models.js';

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await verifyPassword(email, password);
        if (!user) {
            return res.status(401).json({ message: "Verifique sus credenciales" });

            const token = jwt.sign(
                { id: user.id, email: user.email, },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES }
            );

            await saveToken(user.id, token);
            return res.status(200).json({massage: "Inicio de sesión exitoso", token: token});
           
        }

    } catch (error) {
        return res.status(500).json({ message : "Ocurrio un error", error: error });
    }
};

export const logout = async  (req, res ) => {
    try {
        const authHeader = req.headers['autorization'];
        if (!authHeader) return res.status(401).json({ massage : "Necesita autorizacion"});

            const token = authHeader.split(" ")[1];
            if (!token) return res.status(401).json({message : 'formato de autorizacion invalido' });

            const tokenDeleted = await deleteToken(token);
            if (!tokenDeleted) return res.status(400).json({message: "no ce puede cerrar la sesion"})
            
                return res.status(200).json({message: "sesion cerrada exitosamente"});
    } catch (error) {
        return res.status(500).json({message:"token expirado"})
    }
};
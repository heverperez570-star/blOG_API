import { jwt } from "jsonwebtoken";
import { isTokenActive } from "../models/token.models.js";

export const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];
        if (!authHeader) return res.status(401).json({message: "Necesita autenticarse para realizar esta accion."});

        const token = authHeader.split(" ")[1];
        if (!token) return res.status(401).json({message: "Formato al autentificar."});

        try {
            const isActive = await isTokenActive(token);
            if (!isActive) return res.status(401).json({ message: "No autorizado. Por favor, inicie sesión nuevamente." });

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            next();
        } catch (error) {
            return res.status(401).json({ message: "Token inválido o expirado." });
        }
    } catch (error) {
        return res.status(500).json({ message : "Ocurrio un error, intentalo de nuevo mas tarde.", error: error });
    }
};
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function authenticateToken(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

    if (!token) {
        return res.status(401).json({ message: "No autorizado. Debes iniciar sesión." });
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
        return res.status(500).json({ message: "Error de configuración del servidor." });
    }

    try {
        const decoded = jwt.verify(token, secret);

        // Check that the token has a valid user ID
        if (typeof decoded !== "object" || decoded === null || !("userId" in decoded) ||
            !Number.isInteger(decoded.userId) || decoded.userId <= 0) {
            return res.status(401).json({ message: "Token no válido." });
        }

        req.userId = decoded.userId;
        next();
    } catch (error) {
        console.error("Error al verificar JWT:", error);
        return res.status(401).json({ message: "Token inválido o expirado." });
    }
}
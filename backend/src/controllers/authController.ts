import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { registerUser, authenticateUser } from "../services/userService.js";

export async function registerController(req: Request, res: Response) {
    const { username, email, password } = req.body;

    if (typeof username !== "string" || typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({
            message: "Debes proporcionar todos los datos correctamente."
        });
    }

    if (username.trim().length < 3 || username.trim().length > 50 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim().toLowerCase()) || password.length < 8) {
        
        return res.status(400).json({
            message: `Verifica que el usuario tenga entre 3 y 50 caracteres, que el 
                correo sea válido y que la contraseña tenga al menos 8 caracteres.`
        });
    }

    try {
        const user = await registerUser({ 
            username: username.trim(), 
            email: email.trim().toLowerCase(), 
            password 
        });

        const secret = process.env.JWT_SECRET;

        if (!secret) throw new Error("JWT_SECRET no está configurado.");

        const token = jwt.sign({ userId: user.id }, secret, { expiresIn: "1d" });

        return res.status(201).json({ message: "Cuenta creada correctamente.", user, token });
    } catch (error) {
        if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") {
            return res.status(409).json({
                message: "El nombre de usuario o correo electrónico ya está registrado."
            });
        }

        console.error("Error al registrar usuario:", error);
        return res.status(500).json({ message: "Error al registrar el usuario." });
    }
}

export async function loginController(req: Request, res: Response) {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
        return res.status(400).json({ message: "Debes proporcionar tu correo y contraseña." });
    }

    try {
        const user = await authenticateUser(email, password);

        if (!user) {
            return res.status(401).json({message: "Correo electrónico o contraseña incorrectos."});
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) throw new Error("JWT_SECRET no está configurado.");

        const token = jwt.sign({ userId: user.id }, secret, { expiresIn: "1d" });

        return res.json({ message: "Inicio de sesión exitoso.", user, token });
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        return res.status(500).json({ message: "Error al iniciar sesión." });
    }
}
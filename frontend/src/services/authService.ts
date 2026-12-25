import type { AuthResponse } from "../interfaces/user";

const API_URL = import.meta.env.DEV
    ? "http://localhost:3000/api/auth"
    : "https://componentesconexas.onrender.com/api/auth";

export async function registerUser(username: string, email: string, password: string): 
    Promise<AuthResponse> {
    
    const response = await fetch(`${API_URL}/register`, {
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify({ username, email, password })
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "No se pudo registrar el usuario.");
    return data;
}

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) throw new Error(data.message || "No se pudo iniciar sesión.");
    return data;
}
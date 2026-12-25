import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

interface RegisterPageProps {
    onNavigate: (page: "login" | "register") => void;
}

function RegisterPage({ onNavigate }: RegisterPageProps) {
    const { register } = useAuth();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(username, email, password);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Error al registrar el usuario.");
        } finally {
            setLoading(false);
        }
    }

    return(
        <div className="auth-page">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Crear cuenta</h2>

                <label htmlFor="username">Nombre de usuario</label>
                <input id="username" type="text" value={username} 
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="Ej. usuario123"
                    minLength={3} maxLength={50} required/>
                <small className="field-help">Entre 3 y 50 caracteres.</small>

                <label htmlFor="email">Correo electrónico</label>
                <input id="email" type="email" value={email} 
                    onChange={(event) => setEmail(event.target.value)} 
                    placeholder="Ej. usuario@correo.com" required/>
                
                <label htmlFor="password">Contraseña</label>
                <div className="password-field">
                    <input id="password" type={showPassword ? "text" : "password"} value={password} 
                        onChange={(event) => setPassword(event.target.value)} 
                        minLength={8} placeholder="Crea una contraseña" required/>
                    
                    <button type="button" className="password-toggle" 
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                        title={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>
                            {showPassword ? (
                                 <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                                    <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 4.5 9.5 
                                        7a12 12 0 0 1-3.1 4.2M6.2 6.2A13 13 0 0 0 2.5 12c1 2.5 
                                        4.5 7 9.5 7a9.8 9.8 0 0 0 4-.8"/>
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z"/>
                                    <circle cx="12" cy="12" r="3"/>
                                </svg>
                            )}
                    </button>
                </div>
                <small className="field-help">Debe contener al menos 8 caracteres.</small>
                {error && <p className="auth-error">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Registrando ..." : "Registrarse"}
                </button>

                <p>
                    ¿Ya tienes una cuenta? {""}
                    <button type="button" onClick={() => onNavigate("login")}>
                        Inicia sesión
                    </button>
                </p>
            </form>
        </div>
    );
}

export default RegisterPage;
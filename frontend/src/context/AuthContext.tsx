import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../interfaces/user";
import { loginUser, registerUser } from "../services/authService";

interface AuthContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (username: string, email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    // Restore the saved user and token after a page reload
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) as User : null;
    });
    
    const [token, setToken] = useState<string | null>(() => {
        return localStorage.getItem("token");
    });

    async function login(email: string, password: string) {
        const data = await loginUser(email, password);

        setUser(data.user);
        setToken(data.token);

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token)
    }

    async function register(username: string, email: string, password: string) {
        const data = await registerUser(username, email, password);

        setUser(data.user);
        setToken(data.token);

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token)
    }

    function logout() {
        setUser(null);
        setToken(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    }

    return (
        <AuthContext.Provider value={{user, token, 
            isAuthenticated: user !== null && token !== null, login, register, logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) throw new Error("useAuth debe utilizarse dentro de un AuthProvider.");
    return context;
}
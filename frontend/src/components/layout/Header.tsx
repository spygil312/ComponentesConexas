import { useAuth } from "../../context/AuthContext";

interface HeaderProps {
    title?: string;
    subtitle?: string;
    theme: "light" | "dark";
    onToggleTheme: () => void;
    onNavigate: (page: "login" | "register" | null) => void;
    showHomeButton: boolean;
}

function Header({
    title= "Componentes Conexas",
    subtitle = "Construye tu grafo, observa su matriz y avanza paso a paso hacia sus componentes fuertemente conexas.",
    theme, onToggleTheme, onNavigate, showHomeButton }: HeaderProps) {
    
    const { user, isAuthenticated, logout } = useAuth();

    function handleLogout() {
        logout();
        onNavigate("login");
    }

    return (
        <header className="app-header">
            <div>
                <h1>{title}</h1>
                <p>{subtitle}</p>
            </div>
            
            <div className="header-actions"> 
                {showHomeButton && (
                    <button type="button" className="home-button" onClick={() => onNavigate(null)}
                        aria-label="Volver al inicio" title="Volver al inicio">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M3 10.5 12 3l9 7.5 M5 9v12h14V9 M9 21v-7h6v7"/>
                        </svg>    
                    </button>
                )}
                
                {isAuthenticated ? (
                    <>  
                        <div className="user-info">
                                <svg className="user-icon" viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
                                    strokeLinejoin="round" aria-hidden="true">
                                    <circle cx="12" cy="8" r="4"/>
                                    <path d="M5 21a7 7 0 0 1 14 0"/>
                                </svg>

                                <span>{user?.username}</span>
                            </div>

                            <button type="button" onClick={handleLogout}>Cerrar sesión</button>
                    </>
                ) : (
                    <>
                        <button type="button" onClick={() => onNavigate("login")}>Iniciar sesión</button>
                        <button className="primary" type="button" onClick={() => onNavigate("register")}>Registrarse</button>
                    </>
                )}

                <button className="theme-toggle" type="button" onClick={onToggleTheme} 
                    aria-label={`Cambiar a modo ${theme === "light" ? "oscuro" : "claro"}`}
                    title={`Cambiar a modo ${theme === "light" ? "oscuro" : "claro"}`} 
                    aria-pressed={theme === "dark"}>

                    <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="4"/>
                        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 
                            1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
                    </svg>

                    <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"/>
                    </svg>
                </button>
            </div>
        </header>
    );
}

export default Header;
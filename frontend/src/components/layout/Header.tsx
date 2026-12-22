interface HeaderProps {
    title?: string;
    subtitle?: string;
    theme: "light" | "dark";
    onToggleTheme: () => void;
}

function Header({
    title= "Componentes Conexas",
    subtitle = "Construye tu grafo, observa su matriz y avanza paso a paso hacia sus componentes fuertemente conexas.",
    theme, onToggleTheme}: HeaderProps) {
    
    return (
        <header className="app-header">
            <div>
                <h1>{title}</h1>
                <p>{subtitle}</p>
            </div>
            
            <button className="theme-toggle" type="button" onClick={onToggleTheme} 
                aria-label={`Cambiar a modo ${theme === "light" ? "oscuro" : "claro"}`}
                title={`Cambiar a modo ${theme === "light" ? "oscuro" : "claro"}`} 
                aria-pressed={theme === "dark"}
            >

                <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 
                        1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path>
                </svg>

                <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z"></path>
                </svg>
            </button>
        </header>
    );
}

export default Header;
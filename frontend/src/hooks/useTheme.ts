import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function useTheme() {
    const[theme, setTheme] = useState<Theme>(() => {
        try {
            const savedTheme = localStorage.getItem("componentes-conexas-theme");

            if (savedTheme === "light" || savedTheme === "dark") {
                return savedTheme;
            }
        } catch (error) {
            console.warn("No se pudo leer la preferencia de tema guardada.", error);
        }
        return "light";
  });

  useEffect(() => {
      document.documentElement.dataset.theme = theme;

      try {
          localStorage.setItem("componentes-conexas-theme", theme);
      } catch (error) {
          console.warn("No se pudo guardar la preferencia de tema.", error);
      }
  }, [theme]);

  function toggleTheme() {
      setTheme(currentTheme => currentTheme === "light" ? "dark" : "light");
  }
  return {theme, toggleTheme};
}

export default useTheme;
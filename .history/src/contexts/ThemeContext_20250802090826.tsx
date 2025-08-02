import React, { createContext, useContext, useEffect, useState } from "react";

type theme = "light" | "dark" | "system";
type ResolvedTheme = "light" | "dark";

interface ThemeContextType {
    theme: theme;
    ResolvedTheme: ResolvedTheme;
    setTheme: (theme: theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme deve ser usado dentro de um ThemeProvider");
    }
    return context;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<theme>("system");
    const [ResolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");

    useEffect(() => {
        // Obter tema salvo do localStorage ou padrão para o sistema
        const savedTheme = localStorage.getItem("theme") as theme;
        if (savedTheme && ['ight', 'dark', 'system'].includes(savedTheme)) {
            setTheme(savedTheme)
        }
    }, []);

    useEffect(() => {
        const updateResolvedTheme = () => {
            if (theme === 'system') {
                const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
                setResolvedTheme(systemTheme);
            } else {
                setResolvedTheme(theme as ResolvedTheme);
            }
        }

        updateResolvedTheme()

        // Ouça as mudanças no tema do sistema 
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = () => {
            if (theme === 'system') {
                updateResolvedTheme();
            }
        }

        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, [theme])
}

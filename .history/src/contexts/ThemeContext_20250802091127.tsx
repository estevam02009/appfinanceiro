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

    useEffect(() => {
        // Aplicar tema ao documento
        document.documentElement.classList.remove('light', 'dark')
        document.documentElement.classList.add(ResolvedTheme)

        // Salvar tema no localStorage
        localStorage.setItem("theme", ResolvedTheme);
    }, [theme, ResolvedTheme])

    const handleSetTheme = (newTheme: theme) => {
        setTheme(newTheme);
    }

    return (
        <ThemeContext.Provider value={{ theme, ResolvedTheme, setTheme: handleSetTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

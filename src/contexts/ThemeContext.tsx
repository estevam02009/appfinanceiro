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
}

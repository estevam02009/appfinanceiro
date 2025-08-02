import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from "../contexts/ThemeContext";

export const ThemeToggle: React.FC = () => {
    const { theme, setTheme } = useTheme();

    const themes = [
        {
            name: 'light',
            icon: Sun,
        },
        {
            name: 'dark',
            icon: Moon,
        },
        {
            name: 'system',
            icon: Monitor,
        }
    ]
}

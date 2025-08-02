import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from "../contexts/ThemeContext";
// import { label } from "framer-motion/client";

export const ThemeToggle: React.FC = () => {
    const { theme, setTheme } = useTheme();

    const themes = [
        {
            name: 'light',
            icon: Sun,
            label: 'Light',
        },
        {
            name: 'dark',
            icon: Moon,
            label: 'Dark',
        },
        {
            name: 'system',
            icon: Monitor,
            label: 'System',
        }
    ]
}

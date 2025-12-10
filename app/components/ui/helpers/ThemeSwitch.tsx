"use client";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "next-themes";

export default function ThemeSwitch() {
    const { setTheme, resolvedTheme } = useTheme();

    // If theme is not loaded yet, return nothing (prevents hydration mismatch)
    if (!resolvedTheme) return null;

    return resolvedTheme === "dark" ? (
        <FiSun
            className="cursor-pointer"
            onClick={() => setTheme("light")}
        />
    ) : (
        <FiMoon
            className="cursor-pointer text-gray-900"
            onClick={() => setTheme("dark")}
        />
    );
}

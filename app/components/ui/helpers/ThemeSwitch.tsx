'use client';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';

export default function ThemeSwitch() {
  const { setTheme, resolvedTheme } = useTheme();

  // If theme is not loaded yet, return nothing (prevents hydration mismatch)
  if (!resolvedTheme) return null;

  return (
    <motion.div
      initial={{ x: 500, opacity: 0, scale: 0.5 }}
      animate={{ x: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {resolvedTheme === 'dark' ? (
        <FiSun className="cursor-pointer" onClick={() => setTheme('light')} />
      ) : (
        <FiMoon className="cursor-pointer text-gray-900" onClick={() => setTheme('dark')} />
      )}
    </motion.div>
  );
}

"use client"
import { useTheme } from 'next-themes'
import { useEffect, useMemo, useState } from 'react'
import LightModeIcon from '@mui/icons-material/LightMode'
import DarkModeIcon from '@mui/icons-material/DarkMode'

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isLight = useMemo(() => mounted && resolvedTheme === 'light', [mounted, resolvedTheme])

  const toggle = () => setTheme(isLight ? 'dark' : 'light')
  if (!mounted) return null

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      className="relative inline-flex h-6 w-12 items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur text-[0px] hover:bg-white/80 dark:hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20"
    >
      <span
        className={`absolute top-1 left-1 h-4 w-4 rounded-full shadow-md transition-transform duration-200 ease-out will-change-transform ${
          isLight ? 'translate-x-0 bg-white' : 'translate-x-6 bg-white dark:bg-surface'
        }`}
      />
      <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-1.5 text-textSecondary">
        <LightModeIcon fontSize="inherit" style={{ fontSize: 12, opacity: isLight ? 1 : 0.6 }} />
        <DarkModeIcon fontSize="inherit" style={{ fontSize: 12, opacity: isLight ? 0.6 : 1 }} />
      </span>
    </button>
  )
} 
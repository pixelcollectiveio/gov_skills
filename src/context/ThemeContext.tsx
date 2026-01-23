import React, { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark' | 'system'

interface ThemeContextType {
    theme: Theme
    resolvedTheme: 'light' | 'dark'
    setTheme: (theme: Theme) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>(() => {
        // Init from storage or default to system
        if (typeof window !== 'undefined') {
            return (localStorage.getItem('themePreference') as Theme) || 'system'
        }
        return 'system'
    })

    const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light')

    useEffect(() => {
        const root = document.documentElement
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

        const applyTheme = () => {
            let targetTheme: 'light' | 'dark'

            if (theme === 'system') {
                targetTheme = mediaQuery.matches ? 'dark' : 'light'
            } else {
                targetTheme = theme
            }

            setResolvedTheme(targetTheme)

            if (targetTheme === 'dark') {
                root.classList.add('dark')
            } else {
                root.classList.remove('dark')
            }

            root.setAttribute('data-theme', targetTheme)
        }

        applyTheme()

        if (theme === 'system') {
            mediaQuery.addEventListener('change', applyTheme)
            return () => mediaQuery.removeEventListener('change', applyTheme)
        }
    }, [theme])

    const value = {
        theme,
        resolvedTheme,
        setTheme: (newTheme: Theme) => {
            setTheme(newTheme)
            localStorage.setItem('themePreference', newTheme)
        }
    }

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const context = useContext(ThemeContext)
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider')
    }
    return context
}

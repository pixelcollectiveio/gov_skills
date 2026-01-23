import { useTheme } from '../context/ThemeContext'
import { Monitor, Moon, Sun } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    const [isOpen, setIsOpen] = useState(false)

    const toggleOpen = () => setIsOpen(!isOpen)

    const options = [
        { value: 'light', icon: Sun, label: 'Light' },
        { value: 'dark', icon: Moon, label: 'Dark' },
        { value: 'system', icon: Monitor, label: 'System' },
    ] as const

    return (
        <div className="fixed bottom-6 right-6 z-[999] flex flex-col items-end gap-2">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="flex flex-col gap-2 mb-2"
                    >
                        {options.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => {
                                    setTheme(option.value)
                                    setIsOpen(false)
                                }}
                                className={`
                                    flex items-center gap-3 px-4 py-2 rounded-full shadow-lg backdrop-blur-md border transition-all
                                    ${theme === option.value
                                        ? 'bg-[var(--text-primary)] text-[var(--bg-surface)] border-transparent'
                                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--text-primary)]'
                                    }
                                `}
                            >
                                <option.icon size={16} />
                                <span className="text-sm font-medium">{option.label}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={toggleOpen}
                className="
                    w-12 h-12 rounded-full 
                    bg-[var(--bg-surface)] text-[var(--text-primary)]
                    border border-[var(--border-strong)]
                    shadow-lg backdrop-blur-md
                    flex items-center justify-center
                    transition-all duration-200
                    hover:scale-105 hover:border-[var(--text-primary)]
                    focus-visible:ring-2 focus-visible:ring-[var(--text-accent)]
                "
                aria-label="Toggle theme menu"
            >
                {theme === 'light' && <Sun size={20} />}
                {theme === 'dark' && <Moon size={20} />}
                {theme === 'system' && <Monitor size={20} />}
            </button>
        </div>
    )
}

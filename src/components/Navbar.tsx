import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

/* ═══════════════════════════════════════════════════════════════════════════
   NAVBAR — PASSIONFROOT EXACT CLONE
   PRIME: Signature floating pill navigation
   ═══════════════════════════════════════════════════════════════════════════ */

interface DropdownItem {
    label: string
    description?: string
    href: string
}

const employersLinks: DropdownItem[] = [
    { label: 'Translation Engine', description: 'AI-powered skills mapping', href: '/employers#translation' },
    { label: 'Precision Sourcing', description: 'Competency-matched candidates', href: '/employers#sourcing' },
    { label: 'Distribution Network', description: 'Reach 500+ .gov channels', href: '/employers#distribution' },
]

const jobSeekersLinks: DropdownItem[] = [
    { label: 'Browse Opportunities', description: 'Explore government careers', href: '/jobs' },
    { label: 'Skills Profile', description: 'Translate your experience', href: '/job-seekers#profile' },
    { label: 'Career Resources', description: 'Guides and frameworks', href: '/resources' },
]

export default function Navbar() {
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const navRef = useRef<HTMLElement>(null)
    const location = useLocation()

    // Scroll detection for subtle nav transformation
    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 24)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Measure and set nav height variable
    useEffect(() => {
        const updateHeight = () => {
            if (navRef.current) {
                const height = navRef.current.offsetHeight
                document.documentElement.style.setProperty('--nav-h', `${height}px`)
            }
        }

        // Initial set
        updateHeight()

        // Update on resize
        window.addEventListener('resize', updateHeight)

        // Update on scroll (in case padding changes)
        window.addEventListener('scroll', updateHeight, { passive: true })

        return () => {
            window.removeEventListener('resize', updateHeight)
            window.removeEventListener('scroll', updateHeight)
        }
    }, [])

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setActiveDropdown(null)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false)
        setActiveDropdown(null)
    }, [location.pathname])

    // Toggle dropdown (click-to-open, not hover)
    const toggleDropdown = useCallback((name: string) => {
        setActiveDropdown(prev => prev === name ? null : name)
    }, [])

    // Keyboard navigation
    const handleKeyDown = useCallback((e: React.KeyboardEvent, name: string) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            toggleDropdown(name)
        } else if (e.key === 'Escape') {
            setActiveDropdown(null)
        }
    }, [toggleDropdown])

    return (
        <header
            className={`
        fixed top-0 left-0 right-0 z-[150]
        pt-5
      `}
        >
            <nav
                ref={navRef}
                className="container flex items-center justify-between"
                role="navigation"
                aria-label="Main navigation"
            >
                {/* ═══════════════════════════════════════════════════════════════════
            DESKTOP NAVIGATION — TWO SEPARATE FLOATING PILL ISLANDS
            Matching Passionfroot.me/about verbatim
            ═══════════════════════════════════════════════════════════════════ */}
                <div className="hidden lg:flex items-center justify-between w-full">
                    {/* ════════════════════════════════════════════════════════════════
                        LEFT ISLAND: Logo + Divider + Dropdowns
                    ════════════════════════════════════════════════════════════════ */}
                    <div
                        className={`
                            flex items-center gap-4
                            rounded-xl pl-5 pr-3 py-2
                            transition-shadow duration-300
                            border transition-colors duration-500
                            ${isScrolled ? 'shadow-nav' : 'shadow-sm'}
                        `}
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)'
                        }}
                    >
                        {/* Logo */}
                        <Link
                            to="/"
                            className="
                                text-[1.125rem] font-semibold tracking-tight
                                transition-opacity duration-200
                                hover:opacity-80 focus-visible:opacity-80
                                active:opacity-70
                            "
                        >
                            <span style={{ color: 'var(--text-primary)' }}>gov</span><span style={{ color: 'var(--text-accent)' }}>skills</span>
                        </Link>

                        {/* Divider */}
                        <div className="h-5 w-px" style={{ backgroundColor: 'var(--border-strong)' }} aria-hidden="true" />

                        {/* Employers Dropdown */}
                        <NavDropdown
                            name="employers"
                            label="Employers"
                            items={employersLinks}
                            isOpen={activeDropdown === 'employers'}
                            onToggle={() => toggleDropdown('employers')}
                            onKeyDown={(e) => handleKeyDown(e, 'employers')}
                        />

                        {/* Job Seekers Dropdown */}
                        <NavDropdown
                            name="jobseekers"
                            label="Job Seekers"
                            items={jobSeekersLinks}
                            isOpen={activeDropdown === 'jobseekers'}
                            onToggle={() => toggleDropdown('jobseekers')}
                            onKeyDown={(e) => handleKeyDown(e, 'jobseekers')}
                        />
                    </div>

                    {/* ════════════════════════════════════════════════════════════════
                        RIGHT ISLAND: Links + Login + CTA
                    ════════════════════════════════════════════════════════════════ */}
                    <div
                        className={`
                            flex items-center gap-1
                            rounded-xl pl-4 pr-1.5 py-1.5
                            transition-shadow duration-300
                            border transition-colors duration-500
                            ${isScrolled ? 'shadow-nav' : 'shadow-sm'}
                        `}
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)'
                        }}
                    >
                        {/* Resources Link */}
                        <Link
                            to="/resources"
                            className="
                                px-3 py-1.5 text-sm font-medium
                                transition-colors duration-200
                            "
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Resources
                        </Link>

                        {/* Explore Jobs Link */}
                        <Link
                            to="/jobs"
                            className="
                                px-3 py-1.5 text-sm font-medium
                                transition-colors duration-200
                            "
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Explore Jobs
                        </Link>

                        {/* Divider */}
                        <div className="h-5 w-px mx-1" style={{ backgroundColor: 'var(--border-strong)' }} aria-hidden="true" />



                        {/* Primary CTA — Moss Green with light-to-dark hover */}
                        <Link
                            to="/employers"
                            className="
                                group flex items-center gap-1.5
                                px-4 py-2 text-sm font-semibold
                                rounded-lg
                                transition-all duration-200
                                focus-visible:ring-2 focus-visible:ring-offset-2
                                active:scale-[0.98]
                            "
                            style={{
                                backgroundColor: 'var(--btn-primary-bg)',
                                color: 'var(--btn-primary-text)'
                            }}
                        >
                            <span>Book a Demo</span>
                            <ArrowRight
                                size={18}
                                className="-rotate-45 transition-transform duration-200 group-hover:rotate-0"
                            />
                        </Link>
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════════════════════════
            MOBILE NAVIGATION — Pill with hamburger
        ═══════════════════════════════════════════════════════════════════ */}
                <div
                    className={`
            lg:hidden flex items-center justify-between w-full
            rounded-full px-5 py-3 border transition-colors duration-500
            ${isScrolled ? 'shadow-nav' : 'shadow-none'}
          `}
                    style={{
                        backgroundColor: 'var(--bg-surface-alt)',
                        borderColor: 'var(--border-subtle)'
                    }}
                >
                    <Link to="/" className="text-lg font-semibold tracking-tight">
                        <span style={{ color: 'var(--text-primary)' }}>gov</span><span style={{ color: 'var(--text-accent)' }}>skills</span>
                    </Link>

                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="
              p-2 -mr-2
              transition-colors duration-200
            "
                        style={{ color: 'var(--text-primary)' }}
                        aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                {/* Mobile Menu Panel */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -16, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -16, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="
                lg:hidden absolute top-full left-4 right-4 mt-3
                rounded-2xl shadow-lg p-6
                z-[100] border transition-colors duration-500
              "
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)'
                            }}
                        >
                            <div className="space-y-6">
                                {/* Employers Section */}
                                <MobileSection title="Employers" items={employersLinks} />

                                <div className="h-px" style={{ backgroundColor: 'var(--border-subtle)' }} />

                                {/* Job Seekers Section */}
                                <MobileSection title="Job Seekers" items={jobSeekersLinks} />

                                <div className="h-px" style={{ backgroundColor: 'var(--border-subtle)' }} />

                                {/* Resources Link */}
                                <Link
                                    to="/resources"
                                    className="block text-base font-medium transition-colors"
                                    style={{ color: 'var(--text-primary)' }}
                                >
                                    Resources
                                </Link>

                                {/* CTAs */}
                                <div className="flex flex-col gap-3 pt-2">
                                    <Link
                                        to="/jobs"
                                        className="
                      w-full py-3 text-center font-medium
                      border rounded-xl
                      bg-transparent
                      transition-all duration-200
                      active:scale-[0.98]
                    "
                                        style={{
                                            borderColor: 'var(--border-subtle)',
                                            color: 'var(--text-primary)'
                                        }}
                                    >
                                        Explore Jobs
                                    </Link>
                                    <Link
                                        to="/employers"
                                        className="
                      w-full py-3 text-center font-semibold
                      rounded-full
                      flex items-center justify-center gap-2
                      transition-all duration-200
                      active:scale-[0.98]
                    "
                                        style={{
                                            backgroundColor: 'var(--btn-primary-bg)',
                                            color: 'var(--btn-primary-text)'
                                        }}
                                    >
                                        <span>Book a Demo</span>
                                        <ArrowRight size={18} className="-rotate-45 transition-transform duration-200 group-hover:rotate-0" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    )
}

/* ─────────────────────────────────────────────────────────────────────────────
   DROPDOWN COMPONENT — Click-to-open with choreographed motion
   ───────────────────────────────────────────────────────────────────────────── */
interface NavDropdownProps {
    name: string
    label: string
    items: DropdownItem[]
    isOpen: boolean
    onToggle: () => void
    onKeyDown: (e: React.KeyboardEvent) => void
}

function NavDropdown({ label, items, isOpen, onToggle, onKeyDown }: NavDropdownProps) {
    return (
        <div className="relative">
            <button
                onClick={onToggle}
                onKeyDown={onKeyDown}
                className={`
          flex items-center gap-1.5 text-sm font-medium
          transition-colors duration-200
        `}
                style={{ color: isOpen ? 'var(--text-accent)' : 'var(--text-secondary)' }}
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                <span>{label}</span>
                <ChevronDown
                    size={14}
                    className={`
            transition-transform duration-200
            ${isOpen ? 'rotate-180' : ''}
          `}
                />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="
              absolute top-full left-0 mt-4 w-72
              border
              rounded-xl shadow-lg p-2
              origin-top-left transition-colors duration-500
            "
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)'
                        }}
                    >
                        {items.map((item) => (
                            <Link
                                key={item.label}
                                to={item.href}
                                className="
                  block px-4 py-3 rounded-lg
                  transition-colors duration-150
                  group
                  hover:bg-[var(--bg-surface-alt)]
                "
                            >
                                <span className="block text-sm font-medium transition-colors" style={{ color: 'var(--text-primary)' }}>
                                    {item.label}
                                </span>
                                {item.description && (
                                    <span className="block text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                                        {item.description}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

/* ─────────────────────────────────────────────────────────────────────────────
   MOBILE SECTION COMPONENT
   ───────────────────────────────────────────────────────────────────────────── */
interface MobileSectionProps {
    title: string
    items: DropdownItem[]
}

function MobileSection({ title, items }: MobileSectionProps) {
    return (
        <div>
            <span className="block text-xs font-semibold uppercase tracking-wayfinding mb-3" style={{ color: 'var(--text-muted)' }}>
                {title}
            </span>
            <div className="space-y-2">
                {items.map((item) => (
                    <Link
                        key={item.label}
                        to={item.href}
                        className="
              block text-base font-medium
              transition-colors duration-150
            "
                        style={{ color: 'var(--text-primary)' }}
                    >
                        {item.label}
                    </Link>
                ))}
            </div>
        </div>
    )
}

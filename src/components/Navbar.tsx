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
        transition-all duration-300 ease-out
        ${isScrolled ? 'pt-3' : 'pt-5'}
      `}
        >
            <nav
                ref={navRef}
                className="container flex items-center justify-center"
                role="navigation"
                aria-label="Main navigation"
            >
                {/* ═══════════════════════════════════════════════════════════════════
            DESKTOP NAVIGATION — TWO SEPARATE FLOATING PILL ISLANDS
            Matching Passionfroot.me/about verbatim
        ═══════════════════════════════════════════════════════════════════ */}
                <div className="hidden lg:flex items-center justify-between w-full max-w-[1120px]">
                    {/* ════════════════════════════════════════════════════════════════
                        LEFT ISLAND: Logo + Divider + Dropdowns
                    ════════════════════════════════════════════════════════════════ */}
                    <div
                        className={`
                            flex items-center gap-4
                            bg-white border border-warm-gray/30
                            rounded-full pl-5 pr-3 py-2
                            transition-shadow duration-300
                            ${isScrolled ? 'shadow-nav' : 'shadow-sm'}
                        `}
                    >
                        {/* Logo */}
                        <Link
                            to="/"
                            className="
                                text-[1.125rem] font-semibold tracking-tight text-deep-navy
                                transition-opacity duration-200
                                hover:opacity-80 focus-visible:opacity-80
                                active:opacity-70
                            "
                        >
                            govskills
                        </Link>

                        {/* Divider */}
                        <div className="h-5 w-px bg-warm-gray/60" aria-hidden="true" />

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
                            bg-white border border-warm-gray/30
                            rounded-full pl-4 pr-1.5 py-1.5
                            transition-shadow duration-300
                            ${isScrolled ? 'shadow-nav' : 'shadow-sm'}
                        `}
                    >
                        {/* Resources Link */}
                        <Link
                            to="/resources"
                            className="
                                px-3 py-1.5 text-sm font-medium text-deep-navy-70
                                transition-colors duration-200
                                hover:text-deep-navy focus-visible:text-deep-navy
                            "
                        >
                            Resources
                        </Link>

                        {/* Explore Jobs Link */}
                        <Link
                            to="/jobs"
                            className="
                                px-3 py-1.5 text-sm font-medium text-deep-navy-70
                                transition-colors duration-200
                                hover:text-deep-navy focus-visible:text-deep-navy
                            "
                        >
                            Explore Jobs
                        </Link>

                        {/* Divider */}
                        <div className="h-5 w-px bg-warm-gray/60 mx-1" aria-hidden="true" />

                        {/* Login Link (mimicking Passionfroot structure) */}
                        <Link
                            to="/login"
                            className="
                                px-3 py-1.5 text-sm font-medium text-deep-navy-70
                                transition-colors duration-200
                                hover:text-deep-navy focus-visible:text-deep-navy
                            "
                        >
                            Login
                        </Link>

                        {/* Primary CTA — Dark Charcoal Pill (Passionfroot verbatim) */}
                        <Link
                            to="/employers"
                            className="
                                group flex items-center gap-1.5
                                px-4 py-2 text-sm font-semibold
                                bg-[#191A1A] text-white rounded-full
                                transition-all duration-200
                                hover:bg-[#2a2b2b]
                                focus-visible:ring-2 focus-visible:ring-[#191A1A] focus-visible:ring-offset-2
                                active:scale-[0.98]
                            "
                        >
                            <span>Book a Demo</span>
                            <ArrowRight
                                size={14}
                                className="transition-transform duration-200 group-hover:translate-x-0.5"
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
            bg-[#FDFBF7] border border-warm-gray/40
            rounded-full px-5 py-3
            ${isScrolled ? 'shadow-nav' : 'shadow-none'}
          `}
                >
                    <Link to="/" className="text-lg font-semibold tracking-tight text-deep-navy">
                        govskills
                    </Link>

                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="
              p-2 -mr-2 text-deep-navy
              transition-colors duration-200
              hover:text-moss-green
              focus-visible:text-moss-green
            "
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
                bg-white border border-warm-gray/30
                rounded-2xl shadow-lg p-6
                z-[100]
              "
                        >
                            <div className="space-y-6">
                                {/* Employers Section */}
                                <MobileSection title="Employers" items={employersLinks} />

                                <div className="h-px bg-warm-gray/30" />

                                {/* Job Seekers Section */}
                                <MobileSection title="Job Seekers" items={jobSeekersLinks} />

                                <div className="h-px bg-warm-gray/30" />

                                {/* Resources Link */}
                                <Link
                                    to="/resources"
                                    className="block text-base font-medium text-deep-navy hover:text-moss-green transition-colors"
                                >
                                    Resources
                                </Link>

                                {/* CTAs */}
                                <div className="flex flex-col gap-3 pt-2">
                                    <Link
                                        to="/jobs"
                                        className="
                      w-full py-3 text-center font-medium
                      border border-warm-gray rounded-xl
                      text-deep-navy bg-transparent
                      transition-all duration-200
                      hover:border-deep-navy active:scale-[0.98]
                    "
                                    >
                                        Explore Jobs
                                    </Link>
                                    <Link
                                        to="/employers"
                                        className="
                      w-full py-3 text-center font-semibold
                      bg-[#191A1A] text-white rounded-full
                      flex items-center justify-center gap-2
                      transition-all duration-200
                      hover:bg-[#2a2b2b] active:scale-[0.98]
                    "
                                    >
                                        <span>Book a Demo</span>
                                        <ArrowRight size={16} />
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

function NavDropdown({ name, label, items, isOpen, onToggle, onKeyDown }: NavDropdownProps) {
    return (
        <div className="relative">
            <button
                onClick={onToggle}
                onKeyDown={onKeyDown}
                className={`
          flex items-center gap-1.5 text-sm font-medium
          transition-colors duration-200
          ${isOpen ? 'text-moss-green' : 'text-deep-navy-70'}
          hover:text-deep-navy focus-visible:text-deep-navy
        `}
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
              bg-white border border-warm-gray/30
              rounded-xl shadow-lg p-2
              origin-top-left
            "
                    >
                        {items.map((item) => (
                            <Link
                                key={item.label}
                                to={item.href}
                                className="
                  block px-4 py-3 rounded-lg
                  transition-colors duration-150
                  hover:bg-heritage-cream
                  focus-visible:bg-heritage-cream
                  group
                "
                            >
                                <span className="block text-sm font-medium text-deep-navy group-hover:text-moss-green transition-colors">
                                    {item.label}
                                </span>
                                {item.description && (
                                    <span className="block text-xs text-deep-navy-50 mt-0.5">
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
            <span className="block text-xs font-semibold text-warm-gray-dark uppercase tracking-wayfinding mb-3">
                {title}
            </span>
            <div className="space-y-2">
                {items.map((item) => (
                    <Link
                        key={item.label}
                        to={item.href}
                        className="
              block text-base font-medium text-deep-navy
              transition-colors duration-150
              hover:text-moss-green
            "
                    >
                        {item.label}
                    </Link>
                ))}
            </div>
        </div>
    )
}

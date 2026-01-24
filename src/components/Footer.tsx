import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   FOOTER — David EXACT Clone
   PRIME: Precise line separators, exact layout structure
   ═══════════════════════════════════════════════════════════════════════════ */

const footerLinks = [
    {
        title: 'Support',
        links: [
            { label: 'FAQ', href: '/resources#faq' },
            { label: 'Contact Us', href: '/resources#contact' },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About Us', href: '/resources#about' },
            { label: 'Careers', href: '/jobs' },
            { label: 'Resources', href: '/resources' },
        ],
    },
    {
        title: 'For Employers',
        links: [
            { label: 'Translation Engine', href: '/employers#translation' },
            { label: 'Precision Sourcing', href: '/employers#sourcing' },
        ],
    },
    {
        title: 'For Job Seekers',
        links: [
            { label: 'Browse Jobs', href: '/jobs' },
            { label: 'Skills Profile', href: '/job-seekers#profile' },
        ],
    },
]

export default function Footer() {
    return (
        <footer
            className="relative overflow-hidden bg-[#1C1C1C]"
            style={{ borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0' }}
        >
            {/* ═══════════════════════════════════════════════════════════════════
                TOP SECTION — Large Statement (On dark background)
            ═══════════════════════════════════════════════════════════════════ */}
            <div className="container pt-16 pb-12 px-6 lg:px-8">
                <h2
                    className="
                        text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem]
                        font-normal leading-[1.1] tracking-[-0.04em]
                        text-white max-w-3xl
                    "
                >
                    We bring together qualified candidates and the government agencies that need them.
                </h2>
            </div>

            {/* Top Divider Line */}
            <div className="container">
                <div className="h-px bg-white/10" />
            </div>

            {/* ═══════════════════════════════════════════════════════════════════
                MIDDLE SECTION — Newsletter + Sitemap
            ═══════════════════════════════════════════════════════════════════ */}
            <div className="container py-12 px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
                    {/* Left Column — Email Signup */}
                    <div className="lg:col-span-4">
                        <p className="text-white/60 text-sm mb-3">
                            Don't miss out on GovSkills updates.
                        </p>
                        <div className="flex mb-4">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="
                                    flex-1 px-4 py-2.5
                                    bg-transparent border border-white/30
                                    text-white text-sm
                                    placeholder:text-white/40
                                    focus:outline-none focus:border-white/60
                                    transition-colors duration-200
                                "
                                style={{ borderRight: 'none' }}
                            />
                            <button
                                className="
                                    px-4 py-2.5 bg-[#9B5D4A]
                                    text-white flex items-center justify-center
                                    transition-all duration-200
                                    hover:bg-[#8B4D3A]
                                "
                                aria-label="Subscribe"
                            >
                                <ArrowRight size={16} />
                            </button>
                        </div>
                        <a
                            href="#"
                            className="text-white/60 text-sm underline underline-offset-2 hover:text-white transition-colors block mb-6"
                        >
                            Text me instead.
                        </a>
                        <p className="text-white/30 text-xs leading-relaxed max-w-[280px]">
                            *By completing this form you are signing up to receive
                            our emails and can unsubscribe at any time.
                        </p>
                    </div>

                    {/* Right Column — Links Grid */}
                    <div className="lg:col-span-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-6">
                            {footerLinks.map((column) => (
                                <div key={column.title}>
                                    <h3 className="font-semibold text-white text-sm mb-4">
                                        {column.title}
                                    </h3>
                                    <ul className="space-y-2.5">
                                        {column.links.map((link) => (
                                            <li key={link.label}>
                                                <Link
                                                    to={link.href}
                                                    className="
                                                        text-white/50 text-sm
                                                        transition-colors duration-200
                                                        hover:text-white
                                                    "
                                                >
                                                    {link.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Divider Line */}
            <div className="container">
                <div className="h-px bg-white/10" />
            </div>

            {/* ═══════════════════════════════════════════════════════════════════
                BOTTOM SECTION — Logo + Copyright
            ═══════════════════════════════════════════════════════════════════ */}
            <div className="container py-10 px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
                    {/* Logo + Copyright */}
                    <div>
                        <Link
                            to="/"
                            className="
                                inline-block text-5xl lg:text-6xl font-normal tracking-tight
                                text-white mb-4
                                transition-opacity duration-200
                                hover:opacity-80
                            "
                            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                        >
                            govskills
                        </Link>
                        <div className="flex items-center gap-2 text-white/40 text-sm">
                            <span>©2026 GovSkills</span>
                            <span className="text-white/20">·</span>
                            <span className="flex items-center gap-1.5">
                                Made with{' '}
                                <Heart
                                    size={12}
                                    className="text-red-400 fill-red-400 animate-pulse"
                                />
                                {' '}in the USA
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

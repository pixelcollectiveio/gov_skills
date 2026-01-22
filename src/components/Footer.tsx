import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   FOOTER — The Land-Book Style
   PRIME: Cream→Navy gradient, oversized watermark, institutional grid
   ═══════════════════════════════════════════════════════════════════════════ */

const footerLinks = [
    {
        title: 'Product',
        links: [
            { label: 'Translation Engine', href: '/employers#translation' },
            { label: 'Precision Sourcing', href: '/employers#sourcing' },
            { label: 'Distribution Network', href: '/employers#distribution' },
            { label: 'API Access', href: '/resources#api' },
        ],
    },
    {
        title: 'Resources',
        links: [
            { label: 'Case Studies', href: '/resources#cases' },
            { label: 'Documentation', href: '/resources#docs' },
            { label: 'Blog', href: '/resources#blog' },
            { label: 'Help Center', href: '/resources#help' },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About Us', href: '/resources#about' },
            { label: 'Careers', href: '/jobs' },
            { label: 'Contact', href: '/resources#contact' },
            { label: 'Privacy Policy', href: '/resources#privacy' },
        ],
    },
]

export default function Footer() {
    return (
        <footer
            className="
        relative overflow-hidden
        pt-24 lg:pt-32 pb-12
      "
            style={{
                background: 'linear-gradient(to bottom, var(--color-heritage-cream) 0%, #0B1221 100%)',
            }}
        >
            {/* Oversized Watermark — PRIME signature */}
            <div
                className="
          absolute top-0 left-1/2 -translate-x-1/2 w-full
          text-center font-display font-bold
          text-[15vw] leading-none tracking-tight
          text-deep-navy-05 select-none pointer-events-none
          whitespace-nowrap
        "
                aria-hidden="true"
            >
                GOVSKILLS
            </div>

            <div className="container relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">

                    {/* Brand Column */}
                    <div className="lg:col-span-4">
                        <Link
                            to="/"
                            className="
                inline-block text-2xl font-bold tracking-tight 
                text-deep-navy mb-6
                transition-opacity duration-200
                hover:opacity-80
              "
                        >
                            govskills
                        </Link>
                        <p className="text-lg text-deep-navy-70 max-w-sm mb-8 leading-relaxed">
                            Finding a common language for public service.
                        </p>

                        {/* CTA */}
                        <Link
                            to="/employers"
                            className="
                group inline-flex items-center gap-2
                px-6 py-3 bg-moss-green text-white
                rounded-xl font-medium text-sm
                transition-all duration-200
                hover:bg-moss-green-hover hover:shadow-md
                active:scale-[0.98]
              "
                        >
                            <span>Book a Demo</span>
                            <ArrowRight
                                size={16}
                                className="transition-transform duration-200 group-hover:translate-x-0.5"
                            />
                        </Link>
                    </div>

                    {/* Links Grid — NOT centered */}
                    <div className="lg:col-span-8">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
                            {footerLinks.map((column) => (
                                <div key={column.title}>
                                    <h3 className="font-semibold text-deep-navy mb-5">
                                        {column.title}
                                    </h3>
                                    <ul className="space-y-3">
                                        {column.links.map((link) => (
                                            <li key={link.label}>
                                                <Link
                                                    to={link.href}
                                                    className="
                            text-deep-navy-50 text-sm
                            transition-colors duration-200
                            hover:text-deep-navy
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

                {/* Bottom Bar */}
                <div
                    className="
            pt-8 border-t border-white/10
            flex flex-col md:flex-row items-center justify-between gap-4
            text-sm
          "
                >
                    <p className="text-white/40">
                        © {new Date().getFullYear()} GovSkills. All rights reserved.
                    </p>
                    <p className="text-white/40">
                        Made with purpose for public service.
                    </p>
                </div>
            </div>
        </footer>
    )
}

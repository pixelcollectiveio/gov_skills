import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

/* ═══════════════════════════════════════════════════════════════════════════
   HERO SECTION — AGENCOR EXACT MATCH
   Layout: Two-column with left text, right floating card
   Scroll: Linear 1:1, no sticky, no transforms on scroll
   ═══════════════════════════════════════════════════════════════════════════ */



export default function Hero() {
    return (
        <section
            className="sticky top-0 z-[1] overflow-hidden bg-[#f5f3ea]"
            style={{ paddingTop: '120px', paddingBottom: '120px', height: '100vh' }}
        >
            <div className="container h-full flex items-center justify-center">
                <div className="max-w-4xl mx-auto text-center flex flex-col items-center">

                    {/* ═══════════════════════════════════════════════════════════════
                        CENTERED COLUMN — Typography matching Agencor specs
                    ═══════════════════════════════════════════════════════════════ */}
                    {/* Eyebrow — 12px, weight 400, uppercase */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center justify-center gap-6 mb-8"
                    >
                        <span className="text-xs font-normal text-[#141414] opacity-60">
                            ©2025
                        </span>
                        <span className="text-xs font-normal text-[#141414] opacity-60">
                            Civic Utility Platform
                        </span>
                    </motion.div>

                    {/* H1 — 96px target, weight 400, line-height 1.0, letter-spacing -4px */}
                    {/* Dual-tone: primary #141414, secondary #7F7F7F */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="
                                text-[2.5rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5rem] xl:text-[5.5rem]
                                font-normal leading-[1] tracking-[-0.04em]
                                mb-10
                            "
                        style={{ marginLeft: '-0.02em' }}
                    >
                        <span className="text-[#3a392d]">The operating system for </span>
                        <span className="text-[#736e4e]">government hiring.</span>
                    </motion.h1>

                    {/* Body — 28px, weight 400, max-width 660px */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                        className="
                                text-xl md:text-[1.75rem] font-normal text-[#3a392d]
                                leading-[1.25] tracking-[-0.03em]
                                max-w-[660px] mx-auto mb-12
                            "
                    >
                        We bring together qualified candidates and the government agencies
                        that need them. Simple, transparent, and built for public service.
                    </motion.p>

                    {/* CTA Button — 148px × 47px, 8px radius, bg #141414 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Link
                            to="/employers"
                            className="
                                    group inline-flex items-center justify-center gap-2
                                    px-6 py-3
                                    bg-[#736e4e] text-white
                                    rounded-lg text-sm font-semibold
                                    transition-all duration-200
                                    hover:bg-[#3a392d]
                                    focus-visible:ring-2 focus-visible:ring-[#3a392d] focus-visible:ring-offset-2
                                    active:scale-[0.98]
                                "
                        >
                            <span>Book a Demo</span>
                            <ArrowRight
                                size={18}
                                className="-rotate-45 transition-transform duration-200 group-hover:rotate-0"
                            />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

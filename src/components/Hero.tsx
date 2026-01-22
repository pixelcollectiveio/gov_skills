import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import VerticalBentoCarousel from './VerticalBentoCarousel'

/* ═══════════════════════════════════════════════════════════════════════════
   HERO SECTION — HIMS PATTERN
   PRIME: Asymmetric composition, left-heavy text, right carousel
   Creates reading flow toward action
   ═══════════════════════════════════════════════════════════════════════════ */

export default function Hero() {
    return (
        <section
            className="relative overflow-hidden pt-32 lg:pt-40 pb-20 lg:pb-32 min-h-screen sticky top-0 z-0 bg-[#F8F6F2]"
        >
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                    {/* ═══════════════════════════════════════════════════════════════
              LEFT COLUMN — Typography with tension, not centered defaults
              55% of grid (7 columns)
          ═══════════════════════════════════════════════════════════════ */}
                    <div className="lg:col-span-7 min-w-0">
                        {/* Eyebrow — Wayfinding typography */}
                        <motion.span
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="
                inline-block text-moss-green font-semibold
                text-xs tracking-wayfinding uppercase
                mb-6
              "
                        >
                            Civic Utility Platform
                        </motion.span>

                        {/* Headline — 80-110pt equivalent, tight tracking, blur-to-sharp reveal */}
                        <motion.h1
                            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                            className="
                text-[2.75rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem]
                font-medium leading-[1.05] tracking-tight
                text-deep-navy mb-8
                text-balance
              "
                            style={{ marginLeft: '-0.03em' }} /* Optical correction for large type */
                        >
                            The operating system for government hiring.
                        </motion.h1>

                        {/* Subheadline — Relaxed line height, muted */}
                        <motion.p
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                            className="
                text-lg lg:text-xl text-deep-navy-70
                leading-relaxed max-w-xl mb-10
                text-pretty
              "
                        >
                            We bring together qualified candidates and the government agencies
                            that need them. Simple, transparent, and built for public service.
                        </motion.p>

                        {/* CTAs — Real handlers, all 5 states */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            {/* Primary CTA — Moss green, terracotta understates */}
                            <Link
                                to="/employers"
                                className="
                  group inline-flex items-center justify-center gap-2.5
                  px-8 py-4 bg-moss-green text-white
                  rounded-xl font-medium text-base
                  transition-all duration-200
                  hover:bg-moss-green-hover hover:shadow-lg hover:-translate-y-0.5
                  focus-visible:ring-2 focus-visible:ring-moss-green focus-visible:ring-offset-2
                  active:translate-y-0 active:shadow-md
                  min-h-[52px]
                "
                            >
                                <span>For Employers</span>
                                <ArrowRight
                                    size={18}
                                    className="transition-transform duration-200 group-hover:translate-x-1"
                                />
                            </Link>

                            {/* Secondary CTA — Border treatment */}
                            <Link
                                to="/job-seekers"
                                className="
                  inline-flex items-center justify-center
                  px-8 py-4 bg-white border-2 border-warm-gray
                  text-deep-navy rounded-xl font-medium text-base
                  transition-all duration-200
                  hover:border-deep-navy hover:bg-heritage-cream
                  focus-visible:ring-2 focus-visible:ring-deep-navy focus-visible:ring-offset-2
                  active:bg-heritage-cream-dark
                  min-h-[52px]
                "
                            >
                                For Job Seekers
                            </Link>
                        </motion.div>

                        {/* Trust Signals — Premium treatment */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="
                mt-16 pt-8 border-t border-deep-navy-10
                flex flex-wrap items-center gap-x-8 gap-y-3
                text-sm text-deep-navy-50 font-medium
              "
                        >
                            <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-moss-green rounded-full" />
                                Trusted by 50+ Agencies
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-moss-green rounded-full" />
                                SOC2 Compliant
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-moss-green rounded-full" />
                                Built in USA
                            </span>
                        </motion.div>
                    </div>

                    {/* ═══════════════════════════════════════════════════════════════
              RIGHT COLUMN — Vertical Bento Carousel
              45% of grid (5 columns)
              Hidden on mobile, signature element on desktop
          ═══════════════════════════════════════════════════════════════ */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-5 hidden md:block min-w-0"
                    >
                        <VerticalBentoCarousel />
                    </motion.div>

                </div>
            </div>
        </section>
    )
}

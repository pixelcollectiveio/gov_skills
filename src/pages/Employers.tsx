import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Target, Globe } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   EMPLOYERS PAGE
   PRIME: Skills-based hiring rationale, Workflows, Demo CTAs
   ═══════════════════════════════════════════════════════════════════════════ */

export default function Employers() {
    return (
        <main className="pt-32 pb-24">
            <div className="container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl mb-16"
                >
                    <span className="inline-block text-moss-green font-semibold text-xs tracking-wayfinding uppercase mb-4">
                        For Employers
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-tight text-deep-navy mb-6 text-balance">
                        Hire faster. Hire smarter. Stay compliant.
                    </h1>
                    <p className="text-lg text-deep-navy-70 leading-relaxed text-pretty">
                        GovSkills streamlines government hiring with AI-powered skills translation,
                        precision candidate matching, and universal job distribution.
                    </p>
                </motion.div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {[
                        {
                            icon: Zap,
                            title: 'Translation Engine',
                            description: 'Automatically convert private sector resumes into government classification standards.',
                            accent: false,
                        },
                        {
                            icon: Target,
                            title: 'Precision Matching',
                            description: 'AI-powered candidate recommendations based on actual competencies, not keywords.',
                            accent: true,
                        },
                        {
                            icon: Globe,
                            title: 'Universal Distribution',
                            description: 'One-click publishing to 500+ .gov and .edu job boards with full compliance tracking.',
                            accent: false,
                        },
                    ].map((feature, idx) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            className={`
                p-8 rounded-2xl border
                ${feature.accent
                                    ? 'bg-moss-green border-moss-green text-white'
                                    : 'bg-white border-deep-navy-10'
                                }
              `}
                        >
                            <div
                                className={`
                  w-12 h-12 rounded-xl flex items-center justify-center mb-6
                  ${feature.accent ? 'bg-white/10' : 'bg-heritage-cream'}
                `}
                            >
                                <feature.icon
                                    size={24}
                                    strokeWidth={1.5}
                                    className={feature.accent ? 'text-white' : 'text-moss-green'}
                                />
                            </div>
                            <h3 className={`text-xl font-medium mb-3 ${feature.accent ? 'text-white' : 'text-deep-navy'}`}>
                                {feature.title}
                            </h3>
                            <p className={`leading-relaxed ${feature.accent ? 'text-white/80' : 'text-deep-navy-70'}`}>
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Link
                        to="#demo"
                        className="
              group inline-flex items-center justify-center gap-2.5
              px-8 py-4 bg-moss-green text-white
              rounded-xl font-medium text-base
              transition-all duration-200
              hover:bg-moss-green-hover hover:shadow-lg hover:-translate-y-0.5
              active:translate-y-0
            "
                    >
                        <span>Schedule a Demo</span>
                        <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    <Link
                        to="/resources"
                        className="
              inline-flex items-center justify-center
              px-8 py-4 bg-white border-2 border-warm-gray
              text-deep-navy rounded-xl font-medium text-base
              transition-all duration-200
              hover:border-deep-navy hover:bg-heritage-cream
              active:bg-heritage-cream-dark
            "
                    >
                        View Case Studies
                    </Link>
                </motion.div>
            </div>
        </main>
    )
}

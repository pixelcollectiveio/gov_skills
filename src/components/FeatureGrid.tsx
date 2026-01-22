import { motion } from 'framer-motion'
import { FileText, Globe, Target, Users } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   FEATURE GRID — 4-Tile Bento with ONE Pattern Break
   PRIME: Asymmetric composition, one tile breaks color pattern
   ═══════════════════════════════════════════════════════════════════════════ */

const features = [
    {
        title: 'Translation Engine',
        description: 'AI-powered conversion of private sector experience into government classification standards.',
        icon: FileText,
        accent: false,
    },
    {
        title: 'Civic Reach',
        description: 'Instant distribution to 500+ .gov and .edu job boards with full compliance tracking.',
        icon: Globe,
        accent: false,
    },
    {
        title: 'Precision Sourcing',
        description: 'Competency-matched candidates based on actual skills, not keyword density.',
        icon: Target,
        accent: true, // Pattern break — moss green background
    },
    {
        title: 'Universal Distribution',
        description: 'One-click publishing across all mandated channels with audit-ready documentation.',
        icon: Users,
        accent: false,
    },
]

export default function FeatureGrid() {
    return (
        <section
            className="section bg-white relative z-10 rounded-t-[48px] shadow-[0_-4px_32px_rgba(0,0,0,0.06)]"
        >
            <div className="container">
                {/* Section Header — Left-aligned, not centered */}
                <div className="max-w-2xl mb-16 lg:mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="
              text-3xl sm:text-4xl lg:text-5xl font-medium
              tracking-tight leading-tight text-deep-navy mb-6
              text-balance
            "
                    >
                        Infrastructure for the modern public servant.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="text-lg text-deep-navy-70 leading-relaxed text-pretty"
                    >
                        GovSkills replaces manual compliance checklists with an intelligent operating
                        system designed for accuracy, speed, and transparency.
                    </motion.p>
                </div>

                {/* Grid — 4 columns on desktop, asymmetric feel */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 32 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{
                                duration: 0.5,
                                delay: idx * 0.08,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            whileHover={{
                                y: -8,
                                scale: 1.02,
                                boxShadow: '0 20px 40px rgba(26, 28, 32, 0.12)',
                                transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                            }}
                            className={`
                group relative p-8 rounded-2xl cursor-pointer
                border
                h-[360px] flex flex-col
                ${feature.accent
                                    ? 'bg-moss-green border-moss-green text-white'
                                    : 'bg-heritage-cream border-deep-navy-10'
                                }
              `}
                        >
                            {/* Icon */}
                            <div
                                className={`
                  w-12 h-12 rounded-xl flex items-center justify-center mb-6
                  transition-transform duration-300 group-hover:scale-110
                  ${feature.accent ? 'bg-white/10' : 'bg-deep-navy-05'}
                `}
                            >
                                <feature.icon
                                    size={24}
                                    strokeWidth={1.5}
                                    className={feature.accent ? 'text-white' : 'text-deep-navy'}
                                />
                            </div>

                            {/* Content */}
                            <h3
                                className={`
                  text-xl font-medium mb-3
                  ${feature.accent ? 'text-white' : 'text-deep-navy'}
                `}
                            >
                                {feature.title}
                            </h3>
                            <p
                                className={`
                  text-base leading-relaxed
                  ${feature.accent ? 'text-white/80' : 'text-deep-navy-70'}
                `}
                            >
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

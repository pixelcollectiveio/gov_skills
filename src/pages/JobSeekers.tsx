import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, GraduationCap, TrendingUp } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   JOB SEEKERS PAGE
   PRIME: Skills & credentials, Career pathways, Training & mobility
   ═══════════════════════════════════════════════════════════════════════════ */

export default function JobSeekers() {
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
                        For Job Seekers
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-tight text-deep-navy mb-6 text-balance">
                        Your skills, translated for public service.
                    </h1>
                    <p className="text-lg text-deep-navy-70 leading-relaxed text-pretty">
                        Bridge the gap between private sector experience and government requirements.
                        We help you find meaningful work in public service.
                    </p>
                </motion.div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {[
                        {
                            icon: Briefcase,
                            title: 'Skills Profile',
                            description: 'Build a comprehensive profile that translates your experience into government-recognized competencies.',
                        },
                        {
                            icon: TrendingUp,
                            title: 'Career Pathways',
                            description: 'Explore career trajectories and understand the growth potential within public sector roles.',
                        },
                        {
                            icon: GraduationCap,
                            title: 'Training Resources',
                            description: 'Access curated resources to build the skills agencies are actively seeking.',
                        },
                    ].map((feature, idx) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            className="p-8 bg-white border border-deep-navy-10 rounded-2xl"
                        >
                            <div className="w-12 h-12 rounded-xl bg-heritage-cream flex items-center justify-center mb-6">
                                <feature.icon size={24} strokeWidth={1.5} className="text-moss-green" />
                            </div>
                            <h3 className="text-xl font-medium text-deep-navy mb-3">{feature.title}</h3>
                            <p className="text-deep-navy-70 leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                    <Link
                        to="/jobs"
                        className="
              group inline-flex items-center gap-2.5
              px-8 py-4 bg-moss-green text-white
              rounded-xl font-medium text-base
              transition-all duration-200
              hover:bg-moss-green-hover hover:shadow-lg hover:-translate-y-0.5
              active:translate-y-0
            "
                    >
                        <span>Explore Open Positions</span>
                        <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                </motion.div>
            </div>
        </main>
    )
}

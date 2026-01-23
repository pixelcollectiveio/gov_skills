import { motion } from 'framer-motion'
import { Check, Search, BarChart3, Globe, ShieldCheck, MoreHorizontal, ArrowUpRight } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   BENEFITS SECTION — LOWRCARBON CLONE
   Exact replica of the bento grid system from https://lowrcarbon.framer.website/
   
   Specs:
   - Font: Instrument Serif (Headlines), Public Sans (Body)
   - Background: #F9F7F2 (Heritage Cream)
   - Cards: White/Brighter Cream, Rounded corners
   - Grid: 2 rows. Top: 1:1. Bottom: 2:1.
   ═══════════════════════════════════════════════════════════════════════════ */

export default function BenefitsSection() {
    return (
        <section
            className="relative z-[2] shadow-[0_-20px_40px_rgba(0,0,0,0.02)] pt-[clamp(72px,10vh,140px)] pb-[160px] transition-colors duration-500"
            style={{ backgroundColor: 'var(--bg-section-grey)' }}
        >
            <div className="container max-w-[1200px] mx-auto px-6 lg:px-8">

                {/* 1) SECTION HEADER — EXACT LOWRCARBON */}
                <div className="flex flex-col items-center text-center mb-16 space-y-6">
                    {/* Eyebrow Pill */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="px-4 py-1.5 rounded-full shadow-sm border transition-colors duration-500"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)'
                        }}
                    >
                        <span className="text-xs font-medium tracking-wide uppercase" style={{ color: 'var(--text-secondary)' }}>Benefits</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] transition-colors duration-500"
                        style={{
                            fontFamily: '"Instrument Serif", serif',
                            color: 'var(--text-primary)'
                        }}
                    >
                        Why agencies actually <br className="hidden md:block" />
                        like using GovSkills
                    </motion.h2>

                    {/* Subtext */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-xl text-lg leading-relaxed transition-colors duration-500"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        Because hiring for public service shouldn’t feel like decoding a policy manual.
                    </motion.p>
                </div>

                {/* 2) BENTO GRID LAYOUT */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

                    {/* CARD 1 (Top Left) — Automated translation */}
                    <BentoCard
                        title="Automated translation"
                        body="Convert government job requirements into clear, skills-based roles."
                        delay={0.3}
                        className="md:col-span-1 lg:col-span-1.5 min-h-[400px]" // Adjusting col-span logic below
                    >
                        <div className="absolute bottom-6 left-6 right-6 top-1/2 bg-[#1a1c20] rounded-xl shadow-lg border border-white/10 overflow-hidden flex flex-col p-4">
                            {/* Fake Header */}
                            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3">
                                <div className="w-20 h-2 bg-white/20 rounded-full"></div>
                            </div>
                            {/* Content - Nav List style */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-white/90 text-sm p-2 bg-white/5 rounded-lg border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                                        <span>Skills Translated</span>
                                    </div>
                                    <Check size={14} className="text-emerald-400" />
                                </div>
                                <div className="flex items-center gap-3 p-2 opacity-50">
                                    <div className="w-2 h-2 rounded-full bg-white/20"></div>
                                    <div className="w-24 h-2 bg-white/10 rounded-full"></div>
                                </div>
                                <div className="flex items-center gap-3 p-2 opacity-50">
                                    <div className="w-2 h-2 rounded-full bg-white/20"></div>
                                    <div className="w-24 h-2 bg-white/10 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </BentoCard>

                    {/* CARD 2 (Top Right) — Real-time sourcing insights */}
                    <BentoCard
                        title="Real-time sourcing insights"
                        body="See what’s working across roles, locations, and qualification signals."
                        delay={0.4}
                        className="md:col-span-1 lg:col-span-1.5 min-h-[400px]"
                    >
                        <div className="absolute bottom-6 left-6 right-6 top-1/2 bg-[#1a1c20] rounded-xl shadow-lg border border-white/10 overflow-hidden p-5 flex flex-col">
                            <div className="flex items-center justify-between mb-4">
                                <div className="text-white/60 text-xs font-medium uppercase tracking-wider">Engagement</div>
                                <BarChart3 size={16} className="text-emerald-400" />
                            </div>
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="text-3xl font-medium text-white">1,204</span>
                                <span className="text-xs text-emerald-400 flex items-center">+12% <ArrowUpRight size={10} /></span>
                            </div>
                            <div className="text-xs text-white/40 mb-4">Candidates reached</div>

                            {/* Mini Chart Bars */}
                            <div className="flex items-end gap-2 h-12 mt-auto">
                                <div className="flex-1 bg-white/10 rounded-sm h-[40%]"></div>
                                <div className="flex-1 bg-white/10 rounded-sm h-[70%]"></div>
                                <div className="flex-1 bg-emerald-500/80 rounded-sm h-[100%] shadow-[0_0_10px_rgba(16,185,129,0.3)]"></div>
                                <div className="flex-1 bg-white/10 rounded-sm h-[60%]"></div>
                                <div className="flex-1 bg-white/10 rounded-sm h-[80%]"></div>
                            </div>
                        </div>
                    </BentoCard>

                    <div className="col-span-1 md:col-span-2 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
                        {/* CARD 3 (Bottom Left — Wide) — Smart recommendations */}
                        <BentoCard
                            title="Smart recommendations"
                            body="Suggested edits and role matches that reduce friction for both sides."
                            delay={0.5}
                            className="lg:col-span-2 min-h-[400px]"
                        >
                            <div className="absolute bottom-6 left-6 right-6 top-[45%] bg-[#1a1c20] rounded-xl shadow-lg border border-white/10 overflow-hidden p-0 flex flex-col">
                                {/* Search Bar UI */}
                                <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-3">
                                    <Search size={16} className="text-white/40" />
                                    <div className="text-sm text-white/60">Senior Policy Analyst...</div>
                                </div>
                                {/* Suggestions List */}
                                <div className="p-2 space-y-1">
                                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                                                <Globe size={14} />
                                            </div>
                                            <div>
                                                <div className="text-sm text-white group-hover:text-emerald-400 transition-colors">Remote Friendly</div>
                                                <div className="text-[10px] text-white/40">Suggested match</div>
                                            </div>
                                        </div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                                    </div>
                                    <div className="flex items-center justify-between p-3 rounded-lg opacity-50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                                <div className="w-3 h-3 rounded-sm bg-white/20"></div>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="w-24 h-2 bg-white/20 rounded-full"></div>
                                                <div className="w-16 h-1.5 bg-white/10 rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </BentoCard>

                        {/* CARD 4 (Bottom Right — Narrow) — Always audit-ready */}
                        <BentoCard
                            title="Always audit-ready"
                            body="Structured, consistent postings built for public-sector requirements."
                            delay={0.6}
                            className="lg:col-span-1 min-h-[400px]"
                        >
                            <div className="absolute bottom-6 left-6 right-6 top-[45%] bg-[#1a1c20] rounded-xl shadow-lg border border-white/10 overflow-hidden flex items-center justify-center">
                                {/* Verified Indicator */}
                                <div className="relative flex flex-col items-center gap-4">
                                    <div className="relative w-24 h-24 flex items-center justify-center">
                                        {/* Outer ring */}
                                        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                            <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="none" />
                                            <circle cx="50" cy="50" r="40" stroke="#10b981" strokeWidth="6" fill="none" strokeDasharray="251.2" strokeDashoffset="0" className="drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                                        </svg>
                                        <div className="absolute text-2xl font-bold text-white tracking-tight">100%</div>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                                        <ShieldCheck size={12} className="text-emerald-400" />
                                        <span className="text-[10px] font-medium text-emerald-400 uppercase tracking-widest">Verified</span>
                                    </div>
                                    <MoreHorizontal size={16} className="text-white/20 absolute top-2 right-2" />
                                </div>
                            </div>
                        </BentoCard>
                    </div>

                </div>
            </div>
        </section>
    )
}

function BentoCard({ title, body, children, className, delay }: { title: string, body: string, children: React.ReactNode, className?: string, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: delay, ease: [0.16, 1, 0.3, 1] }}
            className={`
                group relative rounded-3xl p-8 overflow-hidden
                shadow-[0_2px_10px_rgba(0,0,0,0.03)]
                hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)]
                transition-all duration-500 ease-out
                flex flex-col
                ${className}
            `}
            style={{ backgroundColor: 'var(--bg-surface)' }}
        >
            {/* Header Content */}
            <div className="relative z-10 mb-8">
                <h3
                    className="text-2xl font-normal mb-3 transition-colors duration-500"
                    style={{
                        fontFamily: '"Instrument Serif", serif',
                        color: 'var(--text-primary)'
                    }}
                >
                    {title}
                </h3>
                <p className="text-sm leading-relaxed max-w-[90%] transition-colors duration-500" style={{ color: 'var(--text-muted)' }}>
                    {body}
                </p>
            </div>

            {/* UI Container */}
            {children}
        </motion.div>
    )
}

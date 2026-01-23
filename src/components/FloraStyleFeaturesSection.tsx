import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/* ═══════════════════════════════════════════════════════════════════════════
   FLORA-STYLE FEATURES SECTION
   Exact clone of FloraFauna.ai "Create at the speed of thought" section
   
   Behavior:
   - 3-card flexbox row with ANIMATED WIDTH REFLOW
   - Hovered card expands to 50%, siblings shrink to 25% each
   - Default: first card expanded
   - Hover/focus/tap: activates card, dims others
   - Smooth 300ms cubic-bezier transition
   - Keyboard accessible via :focus-visible
   ═══════════════════════════════════════════════════════════════════════════ */

/* Premium easing curve */
const FLORA_EASING = 'cubic-bezier(0.2, 0.8, 0.2, 1)'
const TRANSITION_DURATION = '300ms'

interface FeatureCard {
    number: string
    title: string
    body: string
    linkText: string
    linkHref: string
    imagePlaceholder: string
}

const featureCards: FeatureCard[] = [
    {
        number: '01',
        title: 'Jobs decoded',
        body: 'We turn government job posts into plain English so you can see the real opportunity.',
        linkText: 'Learn',
        linkHref: '/job-seekers#decoded',
        imagePlaceholder: 'Job Translation UI'
    },
    {
        number: '02',
        title: 'Match your top skills',
        body: 'See exactly how your skills and experience translates to government roles.',
        linkText: 'Learn',
        linkHref: '/job-seekers#skills',
        imagePlaceholder: 'Skills Matching UI'
    },
    {
        number: '03',
        title: 'Skip the confusion',
        body: 'Navigate federal, state, and local government hiring in one place, with confidence.',
        linkText: 'Learn',
        linkHref: '/job-seekers#clarity',
        imagePlaceholder: 'Navigation UI'
    }
]

export default function FloraStyleFeaturesSection() {
    const [activeIndex, setActiveIndex] = useState(0)

    const handleCardInteraction = useCallback((index: number) => {
        setActiveIndex(index)
    }, [])

    const handleRowMouseLeave = useCallback(() => {
        // Reset to first card on mouse leave (FloraFauna default behavior)
        setActiveIndex(0)
    }, [])

    return (
        <div className="py-20 md:py-32">
            <div className="container max-w-[1400px] mx-auto px-6 lg:px-8">
                {/* ═══════════════════════════════════════════════════════════════
                    DARK STAGE CONTAINER
                    Rounded corners, subtle border, ambient glow
                ═══════════════════════════════════════════════════════════════ */}
                <div
                    className="relative rounded-[32px] overflow-hidden"
                    style={{
                        /* Light background variant - no dark container */
                        backgroundColor: 'transparent'
                    }}
                >
                    {/* No ambient glow for light background */}

                    <div className="relative z-10 py-16 md:py-24 lg:py-32">
                        {/* ═══════════════════════════════════════════════════════════
                            HEADER SECTION — CENTERED FOR LIGHT BACKGROUND
                        ═══════════════════════════════════════════════════════════ */}
                        <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className="text-3xl md:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-[-0.02em] mb-6"
                                style={{ color: '#1a1a1a' }}
                            >
                                Convert your skills into{' '}
                                <span
                                    className="italic"
                                    style={{ fontFamily: '"Instrument Serif", serif' }}
                                >
                                    public good.
                                </span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                                className="text-base md:text-lg mb-8 max-w-xl mx-auto"
                                style={{ color: 'rgba(26, 26, 26, 0.6)' }}
                            >
                                Find roles in city, county, state, or federal government agencies
                                that fit your skills and drive real change.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <Link
                                    to="/jobs"
                                    className="
                                        inline-flex items-center gap-2
                                        px-6 py-3 rounded-lg
                                        bg-[#1a1a1a] text-white text-sm font-medium
                                        transition-all duration-300
                                        hover:bg-[#2a2a2a] hover:scale-[1.02]
                                        focus-visible:ring-2 focus-visible:ring-[#1a1a1a]/30 focus-visible:ring-offset-2
                                    "
                                >
                                    <span>Explore Jobs</span>
                                    <ArrowRight size={14} className="-rotate-45" />
                                </Link>
                            </motion.div>
                        </div>

                        {/* ═══════════════════════════════════════════════════════════
                            INTERACTIVE CARDS — FLEXBOX WIDTH REFLOW
                            Desktop: flex row with animated proportions (50/25/25)
                            Mobile: stacked column
                        ═══════════════════════════════════════════════════════════ */}
                        <div
                            className="flex flex-col md:flex-row gap-4 md:gap-5"
                            onMouseLeave={handleRowMouseLeave}
                            style={{
                                /* Fixed height on desktop to prevent container expansion */
                                minHeight: '420px'
                            }}
                        >
                            {featureCards.map((card, index) => (
                                <FeatureCardComponent
                                    key={card.number}
                                    card={card}
                                    isActive={activeIndex === index}
                                    onInteract={() => handleCardInteraction(index)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

/* ─────────────────────────────────────────────────────────────────────────────
   FEATURE CARD COMPONENT — ANIMATED WIDTH REFLOW
   Uses flex shorthand to animate proportions:
   - Expanded: flex: 2 1 0% (~50% of row)
   - Collapsed: flex: 1 1 0% (~25% of row)
   ───────────────────────────────────────────────────────────────────────────── */
interface FeatureCardComponentProps {
    card: FeatureCard
    isActive: boolean
    onInteract: () => void
}

function FeatureCardComponent({ card, isActive, onInteract }: FeatureCardComponentProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]/20"
            style={{
                backgroundColor: '#fafafa',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                /* ═══════════════════════════════════════════════════════════════
                   ANIMATED FLEX PROPORTIONS
                   Expanded: 2 (50%), Collapsed: 1 (25%)
                   flex: <grow> <shrink> <basis>
                ═══════════════════════════════════════════════════════════════ */
                flex: isActive ? '2 1 0%' : '1 1 0%',
                /* Visual states for expanded/collapsed */
                opacity: isActive ? 1 : 0.6,
                filter: isActive ? 'brightness(1)' : 'brightness(0.95)',
                /* Premium transition with Flora easing */
                transition: `flex ${TRANSITION_DURATION} ${FLORA_EASING}, opacity ${TRANSITION_DURATION} ${FLORA_EASING}, filter ${TRANSITION_DURATION} ${FLORA_EASING}`,
                /* Prevent content from determining width */
                minWidth: 0,
            }}
            onMouseEnter={onInteract}
            onFocus={onInteract}
            onClick={onInteract}  /* Mobile tap support */
            tabIndex={0}
            role="button"
            aria-pressed={isActive}
        >
            {/* Card Content */}
            <div className="p-6 md:p-8">
                {/* Number + Title — Flora-style matching sizes */}
                <div className="flex items-baseline gap-3 mb-5">
                    <span
                        className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-[-0.02em]"
                        style={{ color: 'rgba(26, 26, 26, 0.35)' }}
                    >
                        {card.number}
                    </span>
                    <h3
                        className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-[-0.02em] whitespace-nowrap"
                        style={{ color: 'rgba(26, 26, 26, 0.9)' }}
                    >
                        {card.title}
                    </h3>
                </div>

                {/* Body - line clamp to prevent text reflow */}
                <p
                    className="text-sm md:text-base leading-relaxed"
                    style={{
                        color: 'rgba(26, 26, 26, 0.55)',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        minHeight: '4.5em' /* Stable height */
                    }}
                >
                    {card.body}
                </p>
            </div>

            {/* Media Placeholder Area */}
            <div
                className="mx-6 mb-6 rounded-xl overflow-hidden"
                style={{
                    backgroundColor: '#f0f0f0',
                    border: '1px solid rgba(0, 0, 0, 0.06)',
                    aspectRatio: '16/10'
                }}
            >
                <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-4">
                        {/* Placeholder UI representation */}
                        <div className="space-y-2">
                            <div
                                className="w-32 h-2 rounded-full mx-auto"
                                style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}
                            />
                            <div
                                className="w-24 h-2 rounded-full mx-auto"
                                style={{ backgroundColor: 'rgba(0,0,0,0.07)' }}
                            />
                            <div
                                className="w-20 h-2 rounded-full mx-auto"
                                style={{ backgroundColor: 'rgba(0,0,0,0.05)' }}
                            />
                        </div>
                        <p className="text-xs mt-4 font-medium" style={{ color: 'rgba(0,0,0,0.3)' }}>
                            {card.imagePlaceholder}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}


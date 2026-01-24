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
    const [activeIndex, setActiveIndex] = useState(-1) // Default: -1 (All collapsed/equal)

    const handleCardInteraction = useCallback((index: number) => {
        setActiveIndex(index)
    }, [])

    const handleRowMouseLeave = useCallback(() => {
        // Reset to all collapsed on mouse leave
        setActiveIndex(-1)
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
                            HEADER SECTION — LEFT ALIGNED
                        ═══════════════════════════════════════════════════════════ */}
                        <div className="text-left mb-16 md:mb-20 w-full">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className="text-3xl md:text-4xl lg:text-5xl font-normal leading-[1.1] tracking-[-0.02em] mb-6"
                                style={{ color: '#222F30' }}
                            >
                                Convert your skills into{' '}
                                <span
                                    className="italic"
                                    style={{ fontFamily: '"Instrument Serif", serif', color: '#3D5252' }}
                                >
                                    public good.
                                </span>
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                                className="text-base md:text-lg mb-8 max-w-xl"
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
                                        text-sm font-medium
                                        transition-all duration-300
                                        hover:scale-[1.02]
                                        focus-visible:ring-2 focus-visible:ring-[#222F30]/30 focus-visible:ring-offset-2
                                        bg-[#222F30] text-white
                                        hover:bg-[#A7E26E] hover:text-[#222F30]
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
                                /* Fixed height to ABSOLUTELY PREVENT LAYOUT SHIFT (Bounce) */
                                height: '520px'
                            }}
                        >
                            {featureCards.map((card, index) => (
                                <FeatureCardComponent
                                    key={card.number}
                                    card={card}
                                    isActive={activeIndex === index}
                                    isAnyActive={activeIndex !== -1}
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
    isAnyActive: boolean
    onInteract: () => void
}

function FeatureCardComponent({ card, isActive, isAnyActive, onInteract }: FeatureCardComponentProps) {
    // Determine opacity/filter:
    // - If NO active card (default): Full opacity (1)
    // - If THIS card is active: Full opacity (1)
    // - If OTHER card is active: Dimmed (0.5)

    const isDimmed = isAnyActive && !isActive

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
                opacity: isDimmed ? 0.6 : 1,
                filter: isDimmed ? 'brightness(0.95)' : 'brightness(1)',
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
                {/* Number + Title — Vertical stack with reduced sizes */}
                <div className="flex flex-col gap-2 mb-4">
                    <span
                        className="text-xl md:text-2xl lg:text-3xl font-normal tracking-[-0.02em]"
                        style={{ color: 'rgba(26, 26, 26, 0.35)' }}
                    >
                        {card.number}
                    </span>
                    <h3
                        className="text-2xl md:text-3xl lg:text-4xl font-normal tracking-[-0.02em] leading-[1.1]"
                        style={{ color: 'rgba(26, 26, 26, 0.9)' }}
                    >
                        {card.title}
                    </h3>
                </div>

                {/* Body - Full text visibility, no truncation */}
                <p
                    className="text-sm md:text-base leading-relaxed"
                    style={{
                        color: 'rgba(26, 26, 26, 0.55)',
                        /* Removed clamping to ensure full readability in default state */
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


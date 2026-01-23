import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   FEATURES SECTION — FLORAFAUNA "Create at the speed of thought" EXACT CLONE
   
   Pixel-perfect replication of FloraFauna's section:
   - Dark stage container with rounded corners + subtle border/glow
   - Left-aligned headline with GovSkills copy
   - 3-card horizontal grid with active state dimming system
   - Numbered titles (01, 02, 03) with FloraFauna typography hierarchy
   - Media panels with dimmed/bright states
   - Smooth hover/focus transitions matching FloraFauna timing (500ms)
   ═══════════════════════════════════════════════════════════════════════════ */

interface FeatureCard {
    id: number
    number: string
    title: string
    subtitle: string
    body: string
    link: string
    image: string
}

const features: FeatureCard[] = [
    {
        id: 0,
        number: '01',
        title: 'Ideate',
        subtitle: 'Explore 100s of possibilities',
        body: 'We turn government job posts into plain English so you can see the real opportunity.',
        link: 'Learn',
        image: '/images/uploaded_image_1_1768534322810.jpg'
    },
    {
        id: 1,
        number: '02',
        title: 'Iterate',
        subtitle: 'Get to "final" faster',
        body: 'See exactly how your skills and experience translate to government roles.',
        link: 'Learn',
        image: '/images/uploaded_image_2_1768534322810.jpg'
    },
    {
        id: 2,
        number: '03',
        title: 'Scale',
        subtitle: 'Create scalable workflows',
        body: 'Navigate federal, state, and local government hiring in one place, with confidence.',
        link: 'Learn',
        image: '/images/uploaded_image_3_1768534322810.jpg'
    }
]

/* Card content for GovSkills (replacing FloraFauna titles but keeping structure) */
const govSkillsContent = [
    {
        number: '01',
        title: 'Jobs decoded',
        subtitle: 'Explore 100s of possibilities',
        body: 'We turn government job posts into plain English so you can see the real opportunity.',
    },
    {
        number: '02',
        title: 'Match your top skills',
        subtitle: 'Get to "final" faster',
        body: 'See exactly how your skills and experience translate to government roles.',
    },
    {
        number: '03',
        title: 'Skip the confusion',
        subtitle: 'Create scalable workflows',
        body: 'Navigate federal, state, and local government hiring in one place, with confidence.',
    }
]

export default function FeaturesSection() {
    const [activeCard, setActiveCard] = useState(0)
    const [isLocked, setIsLocked] = useState(false)

    const handleCardActivate = useCallback((index: number) => {
        if (!isLocked) {
            setActiveCard(index)
        }
    }, [isLocked])

    const handleCardClick = useCallback((index: number) => {
        setActiveCard(index)
        setIsLocked(true)
        // Unlock after a brief moment to allow hover to work again
        setTimeout(() => setIsLocked(false), 100)
    }, [])

    return (
        <section
            className="relative py-20 lg:py-28 transition-colors duration-500"
            style={{ backgroundColor: 'var(--bg-page)' }}
        >
            {/* Stage Container — Dark backdrop with rounded corners */}
            <div className="container max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="relative rounded-[28px] lg:rounded-[32px] overflow-hidden"
                    style={{
                        backgroundColor: '#0a0a0a',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        boxShadow: '0 0 80px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.02)'
                    }}
                >
                    {/* Inner Content */}
                    <div className="px-6 sm:px-10 lg:px-16 pt-12 lg:pt-16 pb-10 lg:pb-14">

                        {/* Header / Intro Row — FloraFauna Layout */}
                        <div className="mb-12 lg:mb-16">
                            {/* Headline — FloraFauna style with italic serif */}
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-normal leading-[1.15] tracking-[-0.02em] mb-4"
                                style={{ color: '#ffffff' }}
                            >
                                Convert your skills into{' '}
                                <span
                                    className="italic"
                                    style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
                                >
                                    public good.
                                </span>
                            </motion.h2>

                            {/* Subtext */}
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-base lg:text-lg leading-relaxed max-w-xl mb-6"
                                style={{ color: 'rgba(255, 255, 255, 0.5)' }}
                            >
                                Find roles in city, county, state, or federal government agencies that fit your skills and drive real change.
                            </motion.p>

                            {/* CTA Button — FloraFauna pill style */}
                            <motion.a
                                href="/jobs"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 group"
                                style={{
                                    backgroundColor: 'transparent',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    color: '#ffffff'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent'
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
                                }}
                            >
                                Book a call
                                <ArrowUpRight
                                    size={14}
                                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </motion.a>
                        </div>

                        {/* Card Grid — 3 columns on desktop */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                            {govSkillsContent.map((content, index) => (
                                <FeatureCardItem
                                    key={index}
                                    content={content}
                                    image={features[index].image}
                                    isActive={activeCard === index}
                                    onHover={() => handleCardActivate(index)}
                                    onClick={() => handleCardClick(index)}
                                    delay={0.4 + index * 0.1}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

/* ─────────────────────────────────────────────────────────────────────────────
   FEATURE CARD ITEM — Individual card with active/inactive states
   Exact FloraFauna behavior: active = bright, inactive = dimmed (0.4 opacity)
   ───────────────────────────────────────────────────────────────────────────── */
interface FeatureCardItemProps {
    content: {
        number: string
        title: string
        subtitle: string
        body: string
    }
    image: string
    isActive: boolean
    onHover: () => void
    onClick: () => void
    delay: number
}

function FeatureCardItem({ content, image, isActive, onHover, onClick, delay }: FeatureCardItemProps) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col cursor-pointer outline-none group"
            style={{
                opacity: isActive ? 1 : 0.4,
                transition: 'opacity 500ms cubic-bezier(0.16, 1, 0.3, 1)'
            }}
            onMouseEnter={onHover}
            onFocus={onHover}
            onClick={onClick}
            tabIndex={0}
            role="button"
            aria-pressed={isActive}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onClick()
                }
            }}
        >
            {/* Card Header — Number + Title (FloraFauna style: "01 Ideate") */}
            <div className="flex items-baseline gap-1.5 mb-4">
                <span
                    className="text-xl lg:text-2xl font-light"
                    style={{
                        color: 'rgba(255, 255, 255, 0.25)',
                        fontFamily: '"Instrument Serif", Georgia, serif',
                        letterSpacing: '-0.02em'
                    }}
                >
                    {content.number}
                </span>
                <h3
                    className="text-xl lg:text-2xl font-normal tracking-[-0.02em]"
                    style={{ color: '#ffffff' }}
                >
                    {content.title}
                </h3>
            </div>

            {/* Media Panel — FloraFauna style with inset dark container */}
            <div
                className="relative aspect-[4/3] rounded-xl lg:rounded-2xl overflow-hidden mb-4"
                style={{
                    backgroundColor: '#141414',
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                    boxShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.4)'
                }}
            >
                {/* Image */}
                <img
                    src={image}
                    alt={content.title}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
                    style={{
                        opacity: isActive ? 1 : 0.5,
                        filter: isActive ? 'brightness(1)' : 'brightness(0.6)',
                        transform: isActive ? 'scale(1.02)' : 'scale(1)'
                    }}
                />

                {/* Subtle noise texture overlay */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.03]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
                    }}
                />

                {/* Bottom gradient for depth */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.5) 100%)'
                    }}
                />
            </div>

            {/* Subtitle — Below media (FloraFauna style) */}
            <h4
                className="text-sm lg:text-base font-medium mb-1.5 transition-colors duration-500"
                style={{ color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.6)' }}
            >
                {content.subtitle}
            </h4>

            {/* Body Text */}
            <p
                className="text-xs lg:text-sm leading-relaxed mb-3 transition-colors duration-500"
                style={{ color: isActive ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.35)' }}
            >
                {content.body}
            </p>

            {/* Learn Link with arrow */}
            <a
                href="#"
                className="inline-flex items-center gap-1 text-xs lg:text-sm font-medium mt-auto transition-all duration-300 group/link"
                style={{ color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.4)' }}
                onClick={(e) => e.stopPropagation()}
            >
                Learn
                <ArrowRight
                    size={12}
                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                />
            </a>

            {/* Focus ring for accessibility */}
            <div
                className="absolute -inset-2 rounded-2xl pointer-events-none opacity-0 group-focus-visible:opacity-100 transition-opacity duration-200"
                style={{
                    border: '2px solid rgba(255, 255, 255, 0.25)'
                }}
            />
        </motion.article>
    )
}

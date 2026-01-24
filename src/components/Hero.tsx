import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion, useAnimation, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

/* ═══════════════════════════════════════════════════════════════════════════
   HERO SECTION — BASEL SUPERCLUSTER STYLE WORD REVEAL
   
   Animation: Refined kinetic typography with high-end editorial restraint.
   Trigger: On page load (once).
   Feel: "Typeset coming alive", no bounce, no overshoot.
   ═══════════════════════════════════════════════════════════════════════════ */

const REPLAY_ON_REENTRY = false;

// Split text into words for animation
const headlineWords = [
    { text: "The", style: "sans" },
    { text: "operating", style: "sans" },
    { text: "system", style: "sans" },
    { text: "for", style: "sans" },
    { text: "government", style: "serif" },
    { text: "hiring.", style: "serif" }
]

// Animation variants for word reveal
const wordVariants = {
    hidden: {
        opacity: 0,
        y: 18 // +18px offset
    },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8, // 600-900ms range
            delay: i * 0.05, // 35-65ms stagger
            ease: [0.2, 0.8, 0.2, 1] // Smooth, confident, no bounce
        }
    })
}

// Content variants matching the feel
const contentVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.2, 0.8, 0.2, 1]
        }
    }
}

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null)
    const headlineControls = useAnimation()
    const bodyControls = useAnimation()
    const ctaControls = useAnimation()

    // Track if animation has played to enforce "once per load"
    const hasPlayed = useRef(false)

    // Accessibility: Reduced motion preference
    const shouldReduceMotion = useReducedMotion()

    useEffect(() => {
        const section = sectionRef.current
        if (!section) return

        // Immediate reveal if reduced motion is preferred
        if (shouldReduceMotion) {
            headlineControls.set("visible")
            bodyControls.set("visible")
            ctaControls.set("visible")
            return
        }

        const triggerAnimation = () => {
            if (hasPlayed.current && !REPLAY_ON_REENTRY) return

            console.log("HERO_ANIMATION_START")
            hasPlayed.current = true

            headlineControls.start("visible")

            // Body appears after a slight delay relative to headline
            // headline total time approx: (6 words * 0.05) + 0.8 = 1.1s
            setTimeout(() => {
                bodyControls.start("visible")
            }, 400) // Start body a bit before headline finishes for fluidity

            // CTA appears after body
            setTimeout(() => {
                ctaControls.start("visible")
                console.log("HERO_ANIMATION_COMPLETE")
            }, 600)
        }

        const resetAnimation = () => {
            if (REPLAY_ON_REENTRY) {
                headlineControls.start("hidden")
                bodyControls.start("hidden")
                ctaControls.start("hidden")
            }
        }

        // IntersectionObserver for scroll detection
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        triggerAnimation()
                    } else {
                        resetAnimation()
                    }
                })
            },
            { threshold: 0.2 }
        )

        observer.observe(section)

        // Initial load trigger check (in case already visible)
        const rect = section.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            triggerAnimation()
        }

        return () => observer.disconnect()
    }, [headlineControls, bodyControls, ctaControls, shouldReduceMotion])

    return (
        <section
            ref={sectionRef}
            className="sticky top-0 z-[1] flex flex-col justify-center items-center transition-colors duration-500"
            style={{
                minHeight: 'calc(100svh - var(--nav-h, 80px))',
                paddingTop: 'clamp(64px, 8vh, 120px)',
                paddingBottom: 'clamp(64px, 8vh, 120px)',
                backgroundColor: 'var(--bg-hero)'
            }}
        >
            <div className="container flex justify-center">
                <div className="max-w-4xl mx-auto text-center flex flex-col items-center">

                    {/* ═══════════════════════════════════════════════════════════════
                        HEADLINE — Word-by-word Basel Supercluster style reveal
                    ═══════════════════════════════════════════════════════════════ */}
                    <motion.h1
                        initial="hidden"
                        animate={headlineControls}
                        className="
                            text-[2.5rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5rem] xl:text-[5.5rem]
                            font-normal leading-[1.05] tracking-[-0.04em]
                            mb-10
                        "
                        style={{ marginLeft: '-0.02em' }}
                    >
                        {headlineWords.map((word, i) => (
                            <motion.span
                                key={i}
                                custom={i}
                                variants={wordVariants}
                                className="transition-colors duration-500"
                                style={{
                                    display: 'inline-block',
                                    marginRight: '0.25em',
                                    fontFamily: word.style === "serif"
                                        ? '"Instrument Serif", serif'
                                        : 'inherit',
                                    fontStyle: word.style === "serif" ? 'italic' : 'normal',
                                    willChange: 'transform, opacity',
                                    color: word.style === "serif" ? 'var(--color-lime-accent)' : 'var(--text-primary)'
                                }}
                            >
                                {word.text}
                            </motion.span>
                        ))}
                    </motion.h1>

                    {/* Body Copy */}
                    <motion.p
                        initial="hidden"
                        animate={bodyControls}
                        variants={contentVariants}
                        className="
                            text-xl md:text-[1.75rem] font-normal
                            leading-[1.25] tracking-[-0.03em]
                            max-w-[860px] mx-auto mb-12
                            transition-colors duration-500
                        "
                        style={{ color: 'var(--text-primary)' }}
                    >
                        We bring together qualified candidates and the government agencies
                        that need them. Simple, transparent, and built for public service.
                    </motion.p>

                    {/* CTA Button */}
                    <motion.div
                        initial="hidden"
                        animate={ctaControls}
                        variants={contentVariants}
                        className=""
                    >
                        <Link
                            to="/employers"
                            className="
                                group inline-flex items-center justify-center gap-2
                                px-6 py-3
                                rounded-lg text-sm font-semibold
                                transition-all duration-200
                                focus-visible:ring-2 focus-visible:ring-offset-2
                                active:scale-[0.98]
                                hover:bg-[#A7E26E] hover:text-[#222F30]
                            "
                            style={{
                                backgroundColor: '#222F30',
                                color: '#FFFFFF',
                            }}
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


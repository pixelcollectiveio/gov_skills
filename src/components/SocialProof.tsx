import { motion } from 'framer-motion'

/* ═══════════════════════════════════════════════════════════════════════════
   SOCIAL PROOF — Editorial Composition
   PRIME: NOT centered quote, asymmetric layout, warm B&W treatment
   ═══════════════════════════════════════════════════════════════════════════ */

export default function SocialProof() {
    return (
        <section
            className="section border-t border-deep-navy-05 relative z-10"
            style={{ backgroundColor: 'var(--bg-section-grey)' }}
        >
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

                    {/* Left — Quote (left-aligned, NOT centered) */}
                    <motion.div
                        initial={{ opacity: 0, y: 32 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-6 order-2 lg:order-1"
                    >
                        <figure>
                            {/* Quote — Serif for personality contrast */}
                            <blockquote
                                className="
                  text-2xl sm:text-3xl lg:text-[2.5rem] 
                  font-medium leading-snug tracking-tight
                  text-deep-navy mb-8
                  text-balance
                "
                                style={{ fontStyle: 'normal' }}
                            >
                                "GovSkills has completely transformed how we source technical talent.
                                We went from 3-month hiring cycles to 3 weeks for critical positions."
                            </blockquote>

                            {/* Attribution */}
                            <figcaption className="flex items-center gap-4">
                                {/* Avatar placeholder — using initials */}
                                <div
                                    className="
                    w-12 h-12 rounded-full bg-moss-green
                    flex items-center justify-center
                    text-white font-semibold text-sm
                  "
                                >
                                    SJ
                                </div>
                                <div>
                                    <div className="font-semibold text-deep-navy">Sarah Jenkins</div>
                                    <div className="text-sm text-deep-navy-50">
                                        Deputy Director of HR, City of Austin
                                    </div>
                                </div>
                            </figcaption>
                        </figure>
                    </motion.div>

                    {/* Right — Editorial Image (B&W to color on hover) */}
                    <motion.div
                        initial={{ opacity: 0, x: 32 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-6 order-1 lg:order-2"
                    >
                        <div
                            className="
                relative aspect-[4/3] rounded-2xl overflow-hidden
                shadow-lg group
              "
                        >
                            <img
                                src="/images/uploaded_image_0_1768534322810.jpg"
                                alt="Government team collaborating on hiring workflow"
                                className="
                  w-full h-full object-cover
                  grayscale group-hover:grayscale-0
                  transition-all duration-700 ease-out
                  scale-105 group-hover:scale-100
                "
                                loading="lazy"
                            />
                            {/* Warm overlay */}
                            <div
                                className="
                  absolute inset-0 
                  bg-gradient-to-br from-terracotta/5 to-transparent
                  mix-blend-multiply
                "
                            />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}

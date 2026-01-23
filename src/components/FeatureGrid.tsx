import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

/* ═══════════════════════════════════════════════════════════════════════════
   SECTION 2 — AGENCOR EXACT MATCH
   Layout: Simple typography-driven section
   Specs: 48px Headline, 28px Body, 12px Eyebrow
   Transition: Seamless scroll from Hero (same bg color)
   ═══════════════════════════════════════════════════════════════════════════ */

export default function FeatureGrid() {
    return (
        <section
            className="bg-[#F9F7F2] relative z-[2] shadow-[0_-20px_40px_rgba(0,0,0,0.02)]"
            style={{
                paddingBottom: '160px',
                paddingTop: '120px',
                marginTop: '-18vh',
                borderTopLeftRadius: '24px',
                borderTopRightRadius: '24px',
                scrollMarginTop: '120px'
            }}
        >
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

                    {/* Left Column — Empty for spacing/balance if needed, or keeping content layout */}
                    {/* Agencor uses a layout where this content aligns with the hero content */}

                    <div className="lg:col-span-12">
                        {/* Eyebrow — "ABOUT US" style */}
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-10% 0px' }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="block text-xs font-normal text-[#141414] uppercase tracking-normal mb-8"
                        >
                            ABOUT US
                        </motion.span>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                            {/* Headline Column */}
                            <div className="lg:col-span-7">
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-10% 0px' }}
                                    transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                                    className="
                                        text-3xl sm:text-4xl lg:text-[3rem] 
                                        font-normal leading-[1.1] tracking-[-0.04em]
                                        text-[#141414] mb-8
                                        max-w-[565px]
                                    "
                                >
                                    Infrastructure for the modern public servant.
                                </motion.h2>
                            </div>

                            {/* Content Column */}
                            <div className="lg:col-span-5">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-10% 0px' }}
                                    transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <p className="
                                        text-xl lg:text-[1.75rem] font-normal text-[#141414]
                                        leading-[1.25] tracking-[-0.03em]
                                        mb-8
                                    ">
                                        GovSkills replaces manual compliance checklists with an intelligent operating
                                        system designed for accuracy, speed, and transparency.
                                    </p>

                                    {/* Link CTA - Custom underline style */}
                                    <Link
                                        to="/resources"
                                        className="
                                            group inline-block
                                            text-xs font-normal text-[#141414]
                                            relative pb-1
                                        "
                                    >
                                        Read more about us
                                        <span className="
                                            absolute bottom-0 left-0 w-full h-[1px] bg-[#141414]
                                            transition-all duration-300 ease-out
                                            group-hover:w-0
                                        "/>
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

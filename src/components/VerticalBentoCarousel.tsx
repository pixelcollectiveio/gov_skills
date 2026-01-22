import { motion } from 'framer-motion'

/* ═══════════════════════════════════════════════════════════════════════════
   VERTICAL BENTO CAROUSEL — PRIME Signature Element
   Continuous scroll animation, no controls, masked edges
   ═══════════════════════════════════════════════════════════════════════════ */

interface BentoCard {
    id: number
    title: string
    subtitle: string
    image: string
}

// Real content, no Lorem ipsum (PRIME mandate)
const carouselCards: BentoCard[] = [
    {
        id: 1,
        title: 'Jobs Dashboard',
        subtitle: 'Manage postings at scale',
        image: '/images/uploaded_image_0_1768534322810.jpg',
    },
    {
        id: 2,
        title: 'Candidate Matching',
        subtitle: 'AI-powered competency analysis',
        image: '/images/uploaded_image_1_1768534322810.jpg',
    },
    {
        id: 3,
        title: 'Skills Translation',
        subtitle: 'Bridge private to public sector',
        image: '/images/uploaded_image_2_1768534322810.jpg',
    },
    {
        id: 4,
        title: 'Total Compensation',
        subtitle: 'Benefits transparency',
        image: '/images/uploaded_image_3_1768534322810.jpg',
    },
    {
        id: 5,
        title: 'Career Pathways',
        subtitle: 'Visualize growth trajectories',
        image: '/images/uploaded_image_4_1768534322810.jpg',
    },
]

// Triple the cards for seamless loop
const displayCards = [...carouselCards, ...carouselCards, ...carouselCards]

export default function VerticalBentoCarousel() {
    const column1Cards = displayCards.filter((_, i) => i % 2 === 0)
    const column2Cards = displayCards.filter((_, i) => i % 2 === 1)

    return (
        <div
            className="
        relative h-[640px] lg:h-[720px] w-full
        overflow-hidden flex gap-5
      "
            style={{
                maskImage: 'linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)',
            }}
            aria-hidden="true"
        >
            {/* Column 1 — Scrolls Up */}
            <div className="w-1/2 relative">
                <div
                    className="
            flex flex-col gap-5 absolute top-0 left-0 w-full
            animate-scroll-up
          "
                    style={{ willChange: 'transform' }}
                >
                    {column1Cards.map((card, idx) => (
                        <BentoCardItem key={`col1-${card.id}-${idx}`} card={card} />
                    ))}
                </div>
            </div>

            {/* Column 2 — Scrolls Down (offset start) */}
            <div className="w-1/2 relative">
                <div
                    className="
            flex flex-col gap-5 absolute -top-[100%] left-0 w-full
            animate-scroll-down
          "
                    style={{ willChange: 'transform' }}
                >
                    {column2Cards.map((card, idx) => (
                        <BentoCardItem key={`col2-${card.id}-${idx}`} card={card} />
                    ))}
                </div>
            </div>
        </div>
    )
}

/* ─────────────────────────────────────────────────────────────────────────────
   BENTO CARD — Hover reveals color, premium interaction
   ───────────────────────────────────────────────────────────────────────────── */
function BentoCardItem({ card }: { card: BentoCard }) {
    return (
        <motion.div
            className="
        relative w-full aspect-[4/3] rounded-2xl overflow-hidden
        border border-deep-navy-10 bg-white
        shadow-sm
        group
      "
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
            {/* Image — B&W to color on hover */}
            <div className="absolute inset-0">
                <img
                    src={card.image}
                    alt=""
                    className="
            w-full h-full object-cover
            grayscale group-hover:grayscale-0
            transition-all duration-500 ease-out
          "
                    loading="lazy"
                />
            </div>

            {/* Gradient overlay */}
            <div
                className="
          absolute inset-0
          bg-gradient-to-t from-deep-navy/70 via-deep-navy/20 to-transparent
        "
            />

            {/* Text content */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="block text-white font-medium text-base leading-snug">
                    {card.title}
                </span>
                <span className="block text-white/70 text-sm mt-1">
                    {card.subtitle}
                </span>
            </div>
        </motion.div>
    )
}

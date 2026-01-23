import Hero from '../components/Hero'
import BenefitsSection from '../components/BenefitsSection'

/* ═══════════════════════════════════════════════════════════════════════════
   HOME PAGE
   PRIME: Orientation, clarity, conversion
   ═══════════════════════════════════════════════════════════════════════════ */

export default function Home() {
    return (
        <main>
            <Hero />
            <BenefitsSection />
            {/* SocialProof temporarily removed for redesign */}
        </main>
    )
}

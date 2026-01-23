import Hero from '../components/Hero'
import BenefitsSection from '../components/BenefitsSection'
import SocialProof from '../components/SocialProof'

/* ═══════════════════════════════════════════════════════════════════════════
   HOME PAGE
   PRIME: Orientation, clarity, conversion
   ═══════════════════════════════════════════════════════════════════════════ */

export default function Home() {
    return (
        <main>
            <Hero />
            <BenefitsSection />
            <SocialProof />
        </main>
    )
}


import Hero from '../components/Hero'
import FeatureGrid from '../components/FeatureGrid'
import SocialProof from '../components/SocialProof'

/* ═══════════════════════════════════════════════════════════════════════════
   HOME PAGE
   PRIME: Orientation, clarity, conversion
   ═══════════════════════════════════════════════════════════════════════════ */

export default function Home() {
    return (
        <main>
            <Hero />
            <FeatureGrid />
            <SocialProof />
        </main>
    )
}

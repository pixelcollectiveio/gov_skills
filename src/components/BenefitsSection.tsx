import FloraStyleFeaturesSection from './FloraStyleFeaturesSection'

/* ═══════════════════════════════════════════════════════════════════════════
   BENEFITS SECTION WRAPPER
   Provides the scroll-overlap container that slides over the sticky Hero.
   The dark FloraStyleFeaturesSection stage is rendered inside.
   ═══════════════════════════════════════════════════════════════════════════ */

export default function BenefitsSection() {
    return (
        <section
            className="relative z-[2] shadow-[0_-20px_40px_rgba(0,0,0,0.02)] transition-colors duration-500"
            style={{ backgroundColor: 'var(--bg-section-grey)' }}
        >
            <FloraStyleFeaturesSection
                id="benefits-placeholder"
                badge="BENEFITS"
                title="Benefits"
                description="Description placeholder"
                cards={[]}
                cta={{ label: 'Learn more', href: '#' }}
            />
        </section>
    )
}

import Hero from '../components/Hero'
import FloraStyleFeaturesSection, { FeatureCard } from '../components/FloraStyleFeaturesSection'

/* ═══════════════════════════════════════════════════════════════════════════
   HOME PAGE
   PRIME: Orientation, clarity, conversion
   ═══════════════════════════════════════════════════════════════════════════ */

const jobSeekersCards: FeatureCard[] = [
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

const employersCards: FeatureCard[] = [
    {
        number: '01',
        title: 'Show real work and impact',
        body: 'Turn complex, bureaucratic language into common, easy-to-understand skills and objectives that resonate with qualified candidates.',
        linkText: 'Learn',
        linkHref: '/employers#impact',
        imagePlaceholder: 'Impact Metrics UI'
    },
    {
        number: '02',
        title: 'Hire the right candidate, faster',
        body: 'Remove confusion, tout benefits, and expand your candidate pool, reducing time-to-fill from months to weeks.',
        linkText: 'Learn',
        linkHref: '/employers#speed',
        imagePlaceholder: 'Pipeline Analytics UI'
    },
    {
        number: '03',
        title: 'Be where candidates are',
        body: "Go beyond government job boards to reach the candidates you're missing – from veterans to private-sector professionals to recent graduates.",
        linkText: 'Learn',
        linkHref: '/employers#reach',
        imagePlaceholder: 'Sourcing Dashboard UI'
    }
]

export default function Home() {
    return (
        <main>
            <Hero />

            {/* ══════════════════════════════════════════════════════════════════════
                JOB SEEKERS SECTION — Sticky Stack
                Slides over Hero (z-10), then sticks top-0 so Employers can slide over it.
            ══════════════════════════════════════════════════════════════════════ */}
            <FloraStyleFeaturesSection
                id="job-seekers"
                badge="JOB SEEKERS"
                title={
                    <>
                        Convert your skills into{' '}
                        <span className="italic" style={{ fontFamily: '"Instrument Serif", serif', color: '#3D5252' }}>
                            public good.
                        </span>
                    </>
                }
                description="Find roles in city, county, state, or federal government agencies that fit your skills and drive real change."
                cards={jobSeekersCards}
                cta={{ label: 'Explore Jobs', href: '/jobs' }}
                style={{ scrollMarginTop: 'calc(var(--nav-h) + 24px)' }}
                className="relative xl:sticky xl:top-0 z-10 shadow-[0_-20px_40px_rgba(0,0,0,0.02)] min-h-screen flex items-center bg-[var(--color-agencor-bg)] mb-40 border-t border-[var(--border-subtle)] rounded-t-[var(--radius-xl)]"
            />

            {/* ══════════════════════════════════════════════════════════════════════
                EMPLOYERS SECTION — Overlap Slide
                Slides over Job Seekers (z-20)
            ══════════════════════════════════════════════════════════════════════ */}
            <FloraStyleFeaturesSection
                id="employers"
                badge="EMPLOYERS"
                title={
                    <>
                        Find mission-driven candidates your traditional{' '}
                        <span className="italic" style={{ fontFamily: '"Instrument Serif", serif', color: '#3D5252' }}>
                            process missed.
                        </span>
                    </>
                }
                description="With ⅓ of government employees eligible to retire in the next decade, agencies are on the cusp of a hiring crisis. The only way out is to find new candidates – and new ways for them to find you."
                cards={employersCards}
                cta={{ label: 'Book a demo', href: '/employers' }}
                style={{ scrollMarginTop: 'calc(var(--nav-h) + 24px)' }}
                className="relative z-20 shadow-[0_-20px_40px_rgba(0,0,0,0.02)] min-h-screen flex items-center bg-white border-t border-[var(--border-subtle)] rounded-t-[var(--radius-xl)]"
            />

            {/* SocialProof temporarily removed for redesign */}
        </main>
    )
}

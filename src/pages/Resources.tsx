import { motion } from 'framer-motion'
import { FileText, Book, Video, HelpCircle } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   RESOURCES PAGE
   PRIME: Documentation, frameworks, institutional narratives
   ═══════════════════════════════════════════════════════════════════════════ */

const resources = [
    {
        icon: FileText,
        title: 'Case Studies',
        description: 'See how agencies have transformed their hiring with GovSkills.',
        count: '12 studies',
    },
    {
        icon: Book,
        title: 'Documentation',
        description: 'Technical guides, API references, and integration tutorials.',
        count: '45+ articles',
    },
    {
        icon: Video,
        title: 'Webinars',
        description: 'Live sessions on skills-based hiring and government recruitment.',
        count: '8 recordings',
    },
    {
        icon: HelpCircle,
        title: 'Help Center',
        description: 'FAQs, troubleshooting guides, and support resources.',
        count: '100+ topics',
    },
]

export default function Resources() {
    return (
        <main className="pt-32 pb-24">
            <div className="container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-2xl mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight text-deep-navy mb-4">
                        Resources
                    </h1>
                    <p className="text-lg text-deep-navy-70 leading-relaxed">
                        Frameworks, documentation, and institutional knowledge for modern government hiring.
                    </p>
                </motion.div>

                {/* Resource Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {resources.map((resource, idx) => (
                        <motion.a
                            key={resource.title}
                            href={`#${resource.title.toLowerCase().replace(' ', '-')}`}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            className="
                group p-8 bg-white border border-deep-navy-10 rounded-2xl
                transition-all duration-200
                hover:border-deep-navy-20 hover:shadow-md
              "
                        >
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 rounded-xl bg-heritage-cream flex items-center justify-center">
                                    <resource.icon size={24} strokeWidth={1.5} className="text-moss-green" />
                                </div>
                                <span className="text-sm text-deep-navy-50 font-medium">{resource.count}</span>
                            </div>
                            <h3 className="text-xl font-medium text-deep-navy mb-2 group-hover:text-moss-green transition-colors">
                                {resource.title}
                            </h3>
                            <p className="text-deep-navy-70 leading-relaxed">{resource.description}</p>
                        </motion.a>
                    ))}
                </div>
            </div>
        </main>
    )
}

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'

/* ═══════════════════════════════════════════════════════════════════════════
   JOBS PAGE
   PRIME: Action-oriented, browse open positions
   ═══════════════════════════════════════════════════════════════════════════ */

// Sample jobs data — Real content, no Lorem ipsum
const sampleJobs = [
    {
        id: 1,
        title: 'Senior Software Engineer',
        agency: 'City of Austin',
        location: 'Austin, TX',
        type: 'Full-time',
        salary: '$95,000 - $125,000',
    },
    {
        id: 2,
        title: 'Data Analyst',
        agency: 'State of California',
        location: 'Sacramento, CA',
        type: 'Full-time',
        salary: '$75,000 - $95,000',
    },
    {
        id: 3,
        title: 'Project Manager',
        agency: 'Federal Aviation Administration',
        location: 'Washington, DC',
        type: 'Full-time',
        salary: '$110,000 - $145,000',
    },
    {
        id: 4,
        title: 'UX Designer',
        agency: 'County of Los Angeles',
        location: 'Los Angeles, CA',
        type: 'Full-time',
        salary: '$85,000 - $115,000',
    },
]

export default function Jobs() {
    return (
        <main className="pt-32 pb-24">
            <div className="container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-2xl mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-medium tracking-tight leading-tight text-deep-navy mb-4">
                        Open Positions
                    </h1>
                    <p className="text-lg text-deep-navy-70 leading-relaxed">
                        Explore current opportunities across city, county, state, and federal agencies.
                    </p>
                </motion.div>

                {/* Job Listings */}
                <div className="space-y-4 mb-12">
                    {sampleJobs.map((job, idx) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <Link
                                to={`/jobs/${job.id}`}
                                className="
                  group block p-6 bg-white border border-deep-navy-10 rounded-xl
                  transition-all duration-200
                  hover:border-deep-navy-20 hover:shadow-md
                "
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div className="min-w-0">
                                        <h2 className="text-lg font-medium text-deep-navy group-hover:text-moss-green transition-colors">
                                            {job.title}
                                        </h2>
                                        <p className="text-deep-navy-70 mt-1">{job.agency}</p>
                                        <div className="flex items-center gap-4 mt-2 text-sm text-deep-navy-50">
                                            <span className="flex items-center gap-1.5">
                                                <MapPin size={14} />
                                                {job.location}
                                            </span>
                                            <span>{job.type}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-moss-green font-medium whitespace-nowrap">
                                            {job.salary}
                                        </span>
                                        <ArrowRight
                                            size={18}
                                            className="text-deep-navy-50 group-hover:text-moss-green group-hover:translate-x-1 transition-all"
                                        />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Load More */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                >
                    <button
                        className="
              px-8 py-3 border-2 border-warm-gray rounded-xl
              font-medium text-deep-navy
              transition-all duration-200
              hover:border-deep-navy hover:bg-heritage-cream
              active:bg-heritage-cream-dark
            "
                    >
                        Load More Positions
                    </button>
                </motion.div>
            </div>
        </main>
    )
}

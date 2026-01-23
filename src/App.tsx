import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import JobSeekers from './pages/JobSeekers'
import Employers from './pages/Employers'
import Jobs from './pages/Jobs'
import Resources from './pages/Resources'

/* ═══════════════════════════════════════════════════════════════════════════
   APP — PRIME Mode Root
   Routes per PRD v2.1 Information Architecture
   ═══════════════════════════════════════════════════════════════════════════ */

function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/job-seekers" element={<JobSeekers />} />
                <Route path="/employers" element={<Employers />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/jobs/:id" element={<Jobs />} />
                <Route path="/resources" element={<Resources />} />
            </Routes>
            <Footer />
            <ThemeToggle />
        </>
    )
}

export default App

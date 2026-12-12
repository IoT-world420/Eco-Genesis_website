import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Layout } from './components/Layout'
import { SEO } from './components/SEO'
const Home = lazy(() => import('./pages/Home'))
const Technology = lazy(() => import('./pages/Technology'))
const HowItWorks = lazy(() => import('./pages/HowItWorks'))
const Recognition = lazy(() => import('./pages/Recognition'))
const Team = lazy(() => import('./pages/Team'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))
function PageFallback() { return <div className="page-loading" role="status">Loading page</div> }
export default function App() { const location = useLocation(); return <Layout><SEO/><AnimatePresence mode="wait"><motion.main key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .22 }}><Suspense fallback={<PageFallback />}><Routes location={location}><Route path="/" element={<Home />} /><Route path="/technology" element={<Technology />} /><Route path="/how-it-works" element={<HowItWorks />} /><Route path="/recognition" element={<Recognition />} /><Route path="/team" element={<Team />} /><Route path="/gallery" element={<Gallery />} /><Route path="/contact" element={<Contact />} /><Route path="/privacy-policy" element={<Legal type="privacy" />} /><Route path="/terms-and-conditions" element={<Legal type="terms" />} /><Route path="*" element={<NotFound />} /></Routes></Suspense></motion.main></AnimatePresence></Layout> }

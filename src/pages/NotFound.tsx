import { Link } from 'react-router-dom'
import { ArrowLeft, CircleAlert } from 'lucide-react'
export default function NotFound() { return <section className="not-found container" aria-labelledby="not-found-title"><CircleAlert size={28} aria-hidden="true" /><p className="eyebrow">404 · Page not found</p><h1 id="not-found-title">This path does not lead to an EcoGenesis page</h1><p>The page may have moved, or the URL may be incomplete.</p><Link className="button button-primary" to="/"><ArrowLeft size={16} /> Return home</Link></section> }

import { Link } from 'react-router-dom'
import { ArrowRight, Check, CircleDot, Cpu, Eye, ScanLine } from 'lucide-react'
export function Button({ children, to, variant='primary' }: { children: React.ReactNode, to?: string, variant?: 'primary'|'secondary' }) { const cls=`button button-${variant}`; return to ? <Link className={cls} to={to}>{children}<ArrowRight size={16}/></Link> : <button className={cls}>{children}<ArrowRight size={16}/></button> }
export function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow"><CircleDot size={13}/>{children}</p> }
export function PageIntro({ eyebrow, title, copy }: { eyebrow: string, title: string, copy: string }) { return <section className="page-intro"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{copy}</p></section> }
export function Capability({ icon: Icon, title, children }: { icon: typeof Cpu, title: string, children: React.ReactNode }) { return <div className="capability"><Icon size={20}/><h3>{title}</h3><p>{children}</p></div> }
export function Status({ children }: { children: React.ReactNode }) { return <span className="status"><span className="status-dot" />{children}</span> }
// Shared page data intentionally lives beside the small visual primitives.
// eslint-disable-next-line react-refresh/only-export-components
export const process = [{ icon: Eye, title: 'Capture', text: 'A camera observes the item placed in the detection area.' }, { icon: ScanLine, title: 'Classify', text: 'A vision model interprets the captured image locally.' }, { icon: Cpu, title: 'Route', text: 'The intended system can support the next collection step.' }]
export function CheckList({ items }: { items: string[] }) { return <ul className="check-list">{items.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul> }

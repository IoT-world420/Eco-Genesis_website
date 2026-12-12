import { useState } from 'react'
import { X } from 'lucide-react'
import { PageIntro } from '../components/UI'

const gallery = [
  ['image','bin.png','Prototype kiosk','The current EcoGenesis kiosk concept with an overhead camera.'],
  ['image','comp.png','Detection experiment','A prototype testing setup for electronic item recognition.'],
  ['image','ui1.png','Monitoring interface','An interface exploration for kiosk status and fill-level monitoring.'],
  ['image','ui2.png','Detection interface','An interface exploration for visual classification.'],
  ['image','recogination-1.jpg','Climate Catalyst','Recognition at Climate Catalyst Summit 2.0.'],
  ['image','paperaward.jpg','Research certificate','NCIOT 2025 paper presentation certificate.'],
  ['video','demo1.mp4','System demonstration','Recorded prototype demonstration.'],
  ['video','demo2.mp4','Live detection','Recorded detection experiment.'],
  ['video','proto.mp4','Prototype testing','Recorded prototype testing session.'],
  ['video','working.mp4','Working prototype','Recorded working prototype session.'],
] as const

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null)
  return <>
    <div className="container"><PageIntro eyebrow="Gallery" title="The work, in evidence" copy="Product photography, interface explorations, prototype testing, recognition moments, and demonstration videos from the EcoGenesis project." /></div>
    <section className="section"><div className="container gallery-grid">{gallery.map(([kind, src, title, caption]) => kind === 'video' ? <div className="gallery-card" key={src}><video className="gallery-media" controls preload="metadata"><source src={`/videos/${src}`} type="video/mp4" /></video><span><strong>{title}</strong><small>{caption}</small></span></div> : <button className="gallery-card" key={src} onClick={() => setSelected(src)}><img src={`/images/${src}`} alt={caption} loading="lazy" /><span><strong>{title}</strong><small>{caption}</small></span></button>)}</div></section>
    {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image preview"><X /></button><img src={`/images/${selected}`} alt="Expanded EcoGenesis project evidence" onClick={event => event.stopPropagation()} /></div>}
  </>
}

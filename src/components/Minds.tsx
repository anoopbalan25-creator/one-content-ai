import { CircleDot, Layers3, Network } from 'lucide-react'
import { Reveal } from './Reveal'

export function Minds({ onWorkspace }: { onWorkspace: () => void }) {
  return <section className="section minds"><Reveal className="minds-copy"><p className="kicker">MINDS</p><h2>A persistent mind for every <em>audience.</em></h2><p className="lead">Minds are living models of your audience: their needs, patterns, preferences and the decisions that followed.</p><button className="text-button" onClick={onWorkspace}>Explore the intelligence model â†’</button></Reveal><Reveal className="mind-visual" delay={.1}><div className="mind-center"><Network/><b>Builder Mind</b><small>1,284 signals</small></div><div className="orb o1"><CircleDot/> Requests</div><div className="orb o2"><Layers3/> Context</div><div className="orb o3"><CircleDot/> Patterns</div><i className="link l1"/><i className="link l2"/><i className="link l3"/></Reveal></section>
}

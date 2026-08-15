import type { ElementType } from 'react'
import { SiFacebook, SiTelegram, SiX } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'

const socials = [['Facebook', SiFacebook], ['X / Twitter', SiX], ['Telegram', SiTelegram], ['LinkedIn', FaLinkedin]]

export function Footer({ onJump }: { onJump: (id: string) => void }) {
  return <footer><div className="footer-grid"><div><img src="/one-content-logo.png" alt="ONE CONTENT" style={{ width: 150, height: 90, objectFit: 'contain' }} /><p>Audience intelligence for better content decisions.</p></div><div><b>PRODUCT</b><button onClick={() => onJump('how-it-works')}>How It Works</button><button onClick={() => onJump('features')}>Features</button><button onClick={() => onJump('faq')}>FAQ</button></div><div><b>COMPANY</b><a href="https://example.com/about" target="_blank" rel="noopener noreferrer" aria-label="About placeholder — replace with official URL" title="Placeholder URL — replace before launch">About</a><a href="https://example.com/contact" target="_blank" rel="noopener noreferrer" aria-label="Contact placeholder — replace with official URL" title="Placeholder URL — replace before launch">Contact</a><small>Company links use placeholder URLs.</small></div><div><b>FOLLOW</b><div className="socials">{socials.map(([label, Icon]) => { const I = Icon as ElementType; return <a key={label as string} href="https://example.com" target="_blank" rel="noopener noreferrer" aria-label={`${label} placeholder — replace with official URL`} title="Placeholder URL — replace before launch"><I /></a> })}</div><small>Social links use placeholder URLs.</small></div></div><div className="copyright">Â© 2026 ONE CONTENT <span>All rights reserved.</span></div></footer>
}

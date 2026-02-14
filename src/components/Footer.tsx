import { motion } from 'framer-motion'
import { site } from '../data/content'
import { logoWhite } from '../data/images'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Topics', href: '#topics' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Tickets', href: site.ticketUrl, external: true },
  { label: 'Book Room', href: site.roomUrl, external: true },
]

export function Footer() {
  return (
    <footer className="relative border-t border-surface-700 py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <motion.a
          href="#"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="block"
        >
          <img src={logoWhite} alt={site.title} className="h-7 w-auto" />
        </motion.a>
        <nav className="flex flex-wrap items-center justify-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="text-sm text-surface-400 hover:text-xrp-light transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-surface-700 text-center text-surface-500 text-sm">
        {site.dates} | Paris Hotel, Las Vegas. The Largest XRP Conference In The World.
      </div>
    </footer>
  )
}

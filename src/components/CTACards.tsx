import { motion } from 'framer-motion'
import { site } from '../data/content'

const cards = [
  {
    title: 'XRPLV26',
    subtitle: 'Buy Ticket',
    href: site.ticketUrl,
    primary: true,
  },
  {
    title: 'Book Discount Room',
    subtitle: 'Book Room',
    href: site.roomUrl,
    primary: false,
  },
]

export function CTACards() {
  return (
    <section className="relative py-16 px-4">
      <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-6">
        {cards.map((card, i) => (
          <motion.a
            key={card.title}
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className={`block rounded-2xl p-8 border transition-all duration-300 hover:scale-[1.02] ${
              card.primary
                ? 'bg-xrp/20 border-xrp/50 hover:border-xrp hover:glow-border'
                : 'bg-surface-800/50 border-surface-600 hover:border-xrp-dark'
            }`}
          >
            <h3 className="font-display font-bold text-xl text-white mb-1">{card.title}</h3>
            <p className="text-surface-400 text-sm mb-4">{card.subtitle}</p>
            <span className={`inline-flex items-center gap-2 font-semibold ${card.primary ? 'text-xrp-light' : 'text-white'}`}>
              {card.primary ? 'Buy Ticket' : 'Book Room'}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

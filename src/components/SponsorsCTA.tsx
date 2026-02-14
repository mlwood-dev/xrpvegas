import { motion } from 'framer-motion'
import { site } from '../data/content'
import { sponsorLogos, sponsorLogoPath } from '../data/sponsors'

export function SponsorsCTA() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-4xl text-white text-center mb-4"
        >
          Companies That Attend XRP Las Vegas
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-surface-400 text-center mb-14"
        >
          Join leading projects and brands in the XRP ecosystem
        </motion.p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8">
          {sponsorLogos.map((filename, i) => (
            <motion.div
              key={filename}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.4) }}
              className="flex items-center justify-center p-4 rounded-xl bg-surface-800/50 border border-surface-600 hover:border-xrp/30 transition-colors h-24 sm:h-28"
            >
              <img
                src={sponsorLogoPath(filename)}
                alt=""
                className="max-h-14 sm:max-h-16 w-auto object-contain"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href={site.sponsorsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xrp-light hover:text-xrp-light/80 font-semibold text-sm"
          >
            View full sponsor list
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

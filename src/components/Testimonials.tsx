import { motion } from 'framer-motion'
import { testimonials } from '../data/content'

export function Testimonials() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-4xl text-white text-center mb-4"
        >
          What People Say
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-surface-400 text-center mb-14"
        >
          Highlights from XRP Las Vegas
        </motion.p>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-surface-800/50 border border-surface-600 p-6 sm:p-8"
            >
              <p className="text-surface-200 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <footer>
                <cite className="not-italic font-semibold text-white">{t.author}</cite>
                {t.role && <span className="block text-sm text-xrp-light">{t.role}</span>}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

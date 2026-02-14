import { motion } from 'framer-motion'
import { about } from '../data/content'
import { aboutImage } from '../data/images'

export function About() {
  return (
    <section id="about" className="relative py-24 px-4">
      <div className="absolute inset-0 bg-surface-900/30" />
      <div className="relative max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-2/5 shrink-0"
        >
          <img
            src={aboutImage}
            alt="XRP Las Vegas event"
            className="rounded-2xl w-full aspect-[4/3] object-cover border border-surface-600"
          />
        </motion.div>
        <div className="flex-1 min-w-0">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-4xl text-white mb-6"
        >
          {about.heading}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-xrp-light font-semibold mb-6"
        >
          {about.intro}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="space-y-4 text-surface-300 leading-relaxed mb-8"
        >
          {about.body.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white font-semibold mb-8"
        >
          {about.cta}
        </motion.p>
        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="space-y-3"
        >
          {about.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-3">
              <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-xrp-light mt-2.5" />
              <span className="text-surface-300 text-sm sm:text-base">{bullet}</span>
            </li>
          ))}
        </motion.ul>
        </div>
      </div>
    </section>
  )
}

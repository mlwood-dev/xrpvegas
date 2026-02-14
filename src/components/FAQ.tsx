import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { faqItems } from '../data/content'

export function FAQ() {
  const [openId, setOpenId] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-24 px-4">
      <div className="absolute inset-0 bg-surface-900/30" />
      <div className="relative max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-4xl text-white text-center mb-4"
        >
          FAQ
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-surface-400 text-center mb-12"
        >
          What can we help you find?
        </motion.p>
        <div className="space-y-2">
          {faqItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="rounded-xl bg-surface-800/50 border border-surface-600 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(openId === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-white hover:bg-surface-700/50 transition-colors"
              >
                <span className="text-sm sm:text-base">{item.q}</span>
                <span className={`shrink-0 transition-transform duration-200 ${openId === i ? 'rotate-180' : ''}`}>
                  <svg className="w-5 h-5 text-xrp-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <AnimatePresence>
                {openId === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 pt-0 text-surface-300 text-sm sm:text-base leading-relaxed border-t border-surface-600/50 pt-4">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

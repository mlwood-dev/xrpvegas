import { useState } from 'react'
import { motion } from 'framer-motion'
import { speakers, site } from '../data/content'
import { getSpeakerAvatar } from '../data/images'

function SpeakerCard({
  speaker,
  index,
}: {
  speaker: { name: string; role: string }
  index: number
}) {
  const [imgError, setImgError] = useState(false)
  const initials = speaker.name.split(' ').map((n) => n[0]).join('').slice(0, 2)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.4) }}
      className="rounded-xl bg-surface-800/50 border border-surface-600 p-4 sm:p-5 hover:border-xrp/40 transition-all duration-300 text-center"
    >
      <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full overflow-hidden bg-surface-700 flex items-center justify-center mb-3">
        {!imgError ? (
          <img
            src={getSpeakerAvatar(speaker.name, 128)}
            alt=""
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="text-xrp-light font-display font-bold text-xl">{initials}</span>
        )}
      </div>
      <h3 className="font-semibold text-white text-sm sm:text-base truncate" title={speaker.name}>
        {speaker.name}
      </h3>
      <p className="text-surface-500 text-xs truncate" title={speaker.role}>
        {speaker.role}
      </p>
    </motion.div>
  )
}

export function Speakers() {
  return (
    <section id="speakers" className="relative py-24 px-4">
      <div className="absolute inset-0 bg-surface-900/20" />
      <div className="relative max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-4xl text-white text-center mb-4"
        >
          Our Speakers
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-surface-400 text-center mb-14"
        >
          Industry leaders and innovators from across the XRP ecosystem
        </motion.p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {speakers.map((speaker, i) => (
            <SpeakerCard key={`${speaker.name}-${i}`} speaker={speaker} index={i} />
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href={site.speakersUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xrp-light hover:text-xrp-light/80 font-semibold"
          >
            View more speakers
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

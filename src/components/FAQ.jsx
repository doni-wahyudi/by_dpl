import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const FAQ_KEYS = [
  { q: 'faq.q1', a: 'faq.a1' },
  { q: 'faq.q2', a: 'faq.a2' },
  { q: 'faq.q3', a: 'faq.a3' },
  { q: 'faq.q4', a: 'faq.a4' },
  { q: 'faq.q5', a: 'faq.a5' },
  { q: 'faq.q6', a: 'faq.a6' },
  { q: 'faq.q7', a: 'faq.a7' },
  { q: 'faq.q8', a: 'faq.a8' },
]

function FaqItem({ qKey, aKey, open, toggle, lang }) {
  return (
    <div className="border-b border-sand last:border-b-0">
      <button onClick={toggle} className="flex w-full items-center justify-between gap-4 py-5 text-left">
        <span className="text-sm font-semibold text-charcoal sm:text-base">{t(qKey, lang)}</span>
        <ChevronDown className={`h-5 w-5 flex-shrink-0 text-warm-gray transition-transform duration-300 ${open ? 'rotate-180 text-terracotta' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-60 pb-5' : 'max-h-0'}`}>
        <p className="text-sm leading-relaxed text-warm-gray">{t(aKey, lang)}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  const [ref, visible] = useScrollReveal(0.08)
  const { lang } = useLang()

  return (
    <section ref={ref} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal mb-12 text-center ${visible ? 'revealed' : ''}`}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-terracotta">{t('faq.heading', lang)}</p>
          <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">{t('faq.title', lang)}</h2>
          <p className="mt-4 text-warm-gray">{t('faq.subtitle', lang)}</p>
        </div>
        <div className={`reveal rounded-2xl border border-sand bg-cream px-4 py-1 sm:px-6 ${visible ? 'revealed' : ''}`}>
          {FAQ_KEYS.map((faq, i) => (
            <FaqItem
              key={i}
              qKey={faq.q}
              aKey={faq.a}
              open={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              lang={lang}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

import { XCircle, CheckCircle } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const COMPARISONS = [
  { pKey: 'ps.p1', sKey: 'ps.s1' },
  { pKey: 'ps.p2', sKey: 'ps.s2' },
  { pKey: 'ps.p3', sKey: 'ps.s3' },
  { pKey: 'ps.p4', sKey: 'ps.s4' },
  { pKey: 'ps.p5', sKey: 'ps.s5' },
  { pKey: 'ps.p6', sKey: 'ps.s6' },
]

export default function ProblemSolution() {
  const [ref, visible] = useScrollReveal(0.08)
  const { lang } = useLang()

  return (
    <section ref={ref} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal mx-auto mb-14 max-w-2xl text-center ${visible ? 'revealed' : ''}`}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-terracotta">
            {t('ps.heading', lang)}
          </p>
          <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">
            {t('ps.title', lang)}
          </h2>
          <p className="mt-4 text-warm-gray">{t('ps.subtitle', lang)}</p>
        </div>

        <div className={`reveal-stagger grid gap-4 sm:grid-cols-2 lg:gap-6 ${visible ? 'revealed' : ''}`}>
          {COMPARISONS.map((c) => (
            <div key={c.pKey} className="flex flex-col gap-3 rounded-xl border border-sand bg-cream p-4 transition hover:shadow-sm sm:flex-row sm:gap-4 sm:p-5">
              <div className="flex items-start gap-3">
                <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-400/70" />
                <p className="text-sm text-warm-gray line-through decoration-red-300/50">{t(c.pKey, lang)}</p>
              </div>
              <div className="hidden h-px w-full bg-sand sm:block sm:h-auto sm:w-px" />
              <div className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald" />
                <p className="text-sm font-medium text-charcoal">{t(c.sKey, lang)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

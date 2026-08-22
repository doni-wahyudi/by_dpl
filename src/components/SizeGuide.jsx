import { Ruler, ArrowRight } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const WA_URL =
  'https://wa.me/62xxxxxxxxxxx?text=Hello%20Admin%20by.dpl,%20I%20would%20like%20to%20consult%20about%20sizing%20and%20products'

const STEPS = [
  { step: '01', tKey: 'size.step1t', dKey: 'size.step1d' },
  { step: '02', tKey: 'size.step2t', dKey: 'size.step2d' },
  { step: '03', tKey: 'size.step3t', dKey: 'size.step3d' },
]

export default function SizeGuide() {
  const [ref, visible] = useScrollReveal(0.1)
  const { lang } = useLang()

  return (
    <section ref={ref} className="bg-gradient-to-b from-cream to-sand/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal mx-auto mb-12 max-w-2xl text-center ${visible ? 'revealed' : ''}`}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-terracotta">{t('size.heading', lang)}</p>
          <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">{t('size.title', lang)}</h2>
          <p className="mt-4 text-warm-gray">{t('size.subtitle', lang)}</p>
        </div>

        <div className={`reveal-stagger mx-auto mb-12 grid max-w-4xl gap-6 sm:grid-cols-3 ${visible ? 'revealed' : ''}`}>
          {STEPS.map((s) => (
            <div key={s.step} className="flex flex-col items-center rounded-2xl border border-sand bg-white p-6 text-center shadow-sm">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/10 text-sm font-bold text-terracotta">{s.step}</span>
              <h3 className="font-display text-base font-semibold text-charcoal">{t(s.tKey, lang)}</h3>
              <p className="mt-2 text-sm text-warm-gray">{t(s.dKey, lang)}</p>
            </div>
          ))}
        </div>

        <div className={`reveal text-center ${visible ? 'revealed' : ''}`}>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-emerald/25 transition hover:bg-emerald-dark sm:px-8 sm:py-4 sm:text-base">
            <Ruler className="h-4 w-4 sm:h-5 sm:w-5" />
            {t('size.cta', lang)}
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </a>
          <p className="mt-3 text-xs text-warm-gray">{t('size.note', lang)}</p>
        </div>
      </div>
    </section>
  )
}

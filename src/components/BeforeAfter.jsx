import { ArrowRight, ArrowLeft } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

export default function BeforeAfter() {
  const [ref, visible] = useScrollReveal(0.12)
  const { lang } = useLang()

  const beforeItems = ['ba.b1', 'ba.b2', 'ba.b3']
  const afterItems  = ['ba.a1', 'ba.a2', 'ba.a3']

  return (
    <section ref={ref} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal mx-auto mb-14 max-w-2xl text-center ${visible ? 'revealed' : ''}`}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-terracotta">{t('ba.heading', lang)}</p>
          <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">{t('ba.title', lang)}</h2>
          <p className="mt-4 text-warm-gray">{t('ba.subtitle', lang)}</p>
        </div>

        <div className={`reveal-stagger grid gap-6 sm:gap-8 sm:grid-cols-2 ${visible ? 'revealed' : ''}`}>
          {/* BEFORE */}
          <div className="group relative overflow-hidden rounded-2xl border border-red-200/60 bg-red-50/40">
            <div className="absolute left-3 top-3 z-10 rounded-full bg-red-500/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white sm:left-4 sm:top-4">
              {t('ba.beforeTag', lang)}
            </div>
            <div className="flex flex-col items-center justify-center p-6 sm:aspect-[3/4] sm:p-8">
              <div className="mb-4 h-36 w-24 rounded-t-full bg-red-200/50 sm:mb-6 sm:h-48 sm:w-32" />
              <ul className="space-y-2 text-sm text-warm-gray">
                {beforeItems.map((k) => (
                  <li key={k} className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 flex-shrink-0 text-red-400" />{t(k, lang)}
                  </li>
                ))}
              </ul>
            </div>
            <p className="border-t border-red-200/60 bg-red-50/60 px-4 py-3 text-center text-xs text-warm-gray italic">
              {t('ba.beforeQuote', lang)}
            </p>
          </div>

          {/* AFTER */}
          <div className="group relative overflow-hidden rounded-2xl border border-emerald/20 bg-emerald/5">
            <div className="absolute left-3 top-3 z-10 rounded-full bg-emerald/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white sm:left-4 sm:top-4">
              {t('ba.afterTag', lang)}
            </div>
            <div className="flex flex-col items-center justify-center p-6 sm:aspect-[3/4] sm:p-8">
              <div className="mb-4 h-44 w-20 rounded-t-full bg-emerald/15 sm:mb-6 sm:h-56 sm:w-24" />
              <ul className="space-y-2 text-sm text-charcoal">
                {afterItems.map((k) => (
                  <li key={k} className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4 flex-shrink-0 text-emerald" />{t(k, lang)}
                  </li>
                ))}
              </ul>
            </div>
            <p className="border-t border-emerald/20 bg-emerald/5 px-4 py-3 text-center text-xs text-charcoal italic">
              {t('ba.afterQuote', lang)}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

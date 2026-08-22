import { MessageCircle, ArrowRight, Camera } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const WA_URL =
  'https://wa.me/62xxxxxxxxxxx?text=Hello%20Admin%20by.dpl,%20I%20would%20like%20to%20inquire%20about%20stock%20and%20sizing%20for%20this%20collection'

const SERIES = [
  {
    tagKey: 'prod.umroh.tag', titleKey: 'prod.umroh.title', descKey: 'prod.umroh.desc',
    fKeys: ['prod.umroh.f1', 'prod.umroh.f2', 'prod.umroh.f3'],
    accent: 'bg-emerald/10 text-emerald-dark border-emerald/20',
    price: 'Rp 489.000', imgBg: 'from-emerald/10 to-emerald/5',
  },
  {
    tagKey: 'prod.daily.tag', titleKey: 'prod.daily.title', descKey: 'prod.daily.desc',
    fKeys: ['prod.daily.f1', 'prod.daily.f2', 'prod.daily.f3'],
    accent: 'bg-terracotta/10 text-terracotta-dark border-terracotta/20',
    price: 'Rp 359.000', imgBg: 'from-terracotta/10 to-terracotta/5',
  },
  {
    tagKey: 'prod.formal.tag', titleKey: 'prod.formal.title', descKey: 'prod.formal.desc',
    fKeys: ['prod.formal.f1', 'prod.formal.f2', 'prod.formal.f3'],
    accent: 'bg-charcoal/5 text-charcoal border-charcoal/10',
    price: 'Rp 589.000', imgBg: 'from-charcoal/5 to-charcoal/[0.02]',
  },
]

export default function Products() {
  const [ref, visible] = useScrollReveal(0.08)
  const { lang } = useLang()

  return (
    <section id="collections" ref={ref} className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal mx-auto mb-14 max-w-2xl text-center ${visible ? 'revealed' : ''}`}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-terracotta">{t('prod.heading', lang)}</p>
          <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">{t('prod.title', lang)}</h2>
          <p className="mt-4 text-warm-gray">{t('prod.subtitle', lang)}</p>
        </div>

        <div className={`reveal-stagger grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 ${visible ? 'revealed' : ''}`}>
          {SERIES.map((s) => (
            <article key={s.tagKey} className="group flex flex-col overflow-hidden rounded-2xl border border-sand bg-white shadow-sm transition hover:shadow-lg">
              <div className={`relative flex aspect-[3/4] items-center justify-center bg-gradient-to-br sm:aspect-[4/5] ${s.imgBg}`}>
                <span className={`absolute left-3 top-3 z-10 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider sm:left-4 sm:top-4 sm:px-3 sm:text-[11px] ${s.accent}`}>
                  {t(s.tagKey, lang)}
                </span>
                <Camera className="h-10 w-10 text-charcoal/10 sm:h-12 sm:w-12" />
                <p className="absolute bottom-3 text-[10px] font-medium uppercase tracking-wider text-charcoal/20">{t('prod.photo', lang)}</p>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-charcoal sm:text-xl">{t(s.titleKey, lang)}</h3>
                  <span className="whitespace-nowrap rounded-full bg-terracotta/10 px-2.5 py-1 text-[11px] font-bold text-terracotta-dark sm:px-3 sm:text-xs">{s.price}</span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-warm-gray">{t(s.descKey, lang)}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                  {s.fKeys.map((k) => (
                    <li key={k} className="rounded-full bg-sand/60 px-2.5 py-1 text-[11px] font-medium text-warm-gray sm:px-3 sm:text-xs">{t(k, lang)}</li>
                  ))}
                </ul>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-emerald py-3 text-sm font-semibold text-white transition hover:bg-emerald-dark sm:mt-6">
                  <MessageCircle className="h-4 w-4" />
                  {t('prod.inquire', lang)}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

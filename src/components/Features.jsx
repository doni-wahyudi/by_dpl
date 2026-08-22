import { Ruler, Sun, Heart, BookOpen } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const FEATURES = [
  { icon: Ruler,    tKey: 'feat.t1', sKey: 'feat.s1', dKey: 'feat.d1' },
  { icon: Sun,      tKey: 'feat.t2', sKey: 'feat.s2', dKey: 'feat.d2' },
  { icon: Heart,    tKey: 'feat.t3', sKey: 'feat.s3', dKey: 'feat.d3' },
  { icon: BookOpen, tKey: 'feat.t4', sKey: 'feat.s4', dKey: 'feat.d4' },
]

export default function Features() {
  const [ref, visible] = useScrollReveal(0.1)
  const { lang } = useLang()

  return (
    <section id="features" ref={ref} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal mx-auto mb-14 max-w-2xl text-center ${visible ? 'revealed' : ''}`}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-terracotta">{t('feat.heading', lang)}</p>
          <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">{t('feat.title', lang)}</h2>
          <p className="mt-4 text-warm-gray">{t('feat.subtitle', lang)}</p>
        </div>
        <div className={`reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-4 ${visible ? 'revealed' : ''}`}>
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.tKey} className="group rounded-2xl border border-sand bg-cream p-5 transition hover:border-terracotta/30 hover:shadow-md sm:p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald/10 text-emerald transition group-hover:bg-terracotta/10 group-hover:text-terracotta">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-charcoal">{t(f.tKey, lang)}</h3>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-terracotta">{t(f.sKey, lang)}</p>
                <p className="mt-3 text-sm leading-relaxed text-warm-gray">{t(f.dKey, lang)}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

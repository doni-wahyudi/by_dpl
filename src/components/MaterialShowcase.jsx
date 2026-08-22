import { Sparkles, Shield, Wind, Droplets } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const FABRICS = [
  { icon: Shield,   nameKey: 'mat.name1', descKey: 'mat.desc1', swatch: 'bg-gradient-to-br from-emerald/20 to-emerald/5' },
  { icon: Sparkles, nameKey: 'mat.name2', descKey: 'mat.desc2', swatch: 'bg-gradient-to-br from-sand to-cream' },
  { icon: Wind,     nameKey: 'mat.name3', descKey: 'mat.desc3', swatch: 'bg-gradient-to-br from-sky-100/60 to-sky-50/30' },
  { icon: Droplets, nameKey: 'mat.name4', descKey: 'mat.desc4', swatch: 'bg-gradient-to-br from-terracotta/15 to-terracotta/5' },
]

export default function MaterialShowcase() {
  const [ref, visible] = useScrollReveal(0.1)
  const { lang } = useLang()

  return (
    <section ref={ref} className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal mx-auto mb-14 max-w-2xl text-center ${visible ? 'revealed' : ''}`}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-terracotta">{t('mat.heading', lang)}</p>
          <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">{t('mat.title', lang)}</h2>
          <p className="mt-4 text-warm-gray">{t('mat.subtitle', lang)}</p>
        </div>
        <div className={`reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4 ${visible ? 'revealed' : ''}`}>
          {FABRICS.map(({ icon: Icon, nameKey, descKey, swatch }) => (
            <div key={nameKey} className="group overflow-hidden rounded-2xl border border-sand bg-white transition hover:shadow-md">
              <div className={`flex h-28 items-center justify-center sm:h-36 ${swatch}`}>
                <Icon className="h-8 w-8 text-charcoal/20 transition group-hover:scale-110 group-hover:text-terracotta/30 sm:h-10 sm:w-10" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-semibold text-charcoal">{t(nameKey, lang)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-warm-gray">{t(descKey, lang)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

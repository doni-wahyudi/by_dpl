import { Star, Quote } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const TESTIMONIALS = [
  { name: 'Fatimah A.', location: 'Jakarta',   textKey: 'test.t1', highlightKey: 'test.h1' },
  { name: 'Nadia K.',   location: 'Bandung',   textKey: 'test.t2', highlightKey: 'test.h2' },
  { name: 'Aisyah R.',  location: 'Surabaya',  textKey: 'test.t3', highlightKey: 'test.h3' },
]

export default function Testimonials() {
  const [ref, visible] = useScrollReveal(0.08)
  const { lang } = useLang()

  return (
    <section id="testimonials" ref={ref} className="bg-sand/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal mx-auto mb-14 max-w-2xl text-center ${visible ? 'revealed' : ''}`}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-terracotta">{t('test.heading', lang)}</p>
          <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">{t('test.title', lang)}</h2>
          <p className="mt-4 text-warm-gray">{t('test.subtitle', lang)}</p>
        </div>
        <div className={`reveal-stagger grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 ${visible ? 'revealed' : ''}`}>
          {TESTIMONIALS.map((item) => (
            <article key={item.name} className="relative flex flex-col rounded-2xl border border-sand bg-white p-6 shadow-sm transition hover:shadow-md">
              <Quote className="mb-4 h-8 w-8 text-terracotta/20" />
              <div className="mb-3 flex gap-1">
                {[1,2,3,4,5].map((i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-warm-gray">{t(item.textKey, lang)}</p>
              <div className="mt-6 border-t border-sand pt-4">
                <p className="font-semibold text-charcoal">{item.name}</p>
                <p className="text-xs text-warm-gray">{item.location}</p>
                <span className="mt-2 inline-block rounded-full bg-emerald/10 px-3 py-0.5 text-[11px] font-medium text-emerald-dark">
                  {t(item.highlightKey, lang)}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

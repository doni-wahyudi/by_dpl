import { Heart, Quote } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

export default function BrandStory() {
  const [ref, visible] = useScrollReveal(0.12)
  const { lang } = useLang()

  return (
    <section ref={ref} className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal grid items-center gap-12 lg:grid-cols-2 ${visible ? 'revealed' : ''}`}>
          {/* Image placeholder */}
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl bg-gradient-to-br from-sand to-cream shadow-lg ring-1 ring-charcoal/5 sm:aspect-square">
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 sm:p-10">
              <Heart className="h-16 w-16 text-terracotta/15" />
              <p className="font-display text-lg italic text-charcoal/30">{t('story.portrait', lang)}</p>
            </div>
          </div>

          {/* Story text */}
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-terracotta">{t('story.heading', lang)}</p>
            <h2 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">{t('story.title', lang)}</h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-warm-gray sm:text-base">
              <p>
                {t('story.p1before', lang)} <em>{t('story.p1italic', lang)}</em>{t('story.p1after', lang)}
              </p>
              <p>{t('story.p2', lang)}</p>
              <p>{t('story.p3', lang)}</p>
              <p className="font-semibold text-charcoal">
                {t('story.promise', lang)}{' '}
                <span className="text-terracotta">{t('story.promiseTxt', lang)}</span>
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <Quote className="h-5 w-5 text-terracotta/40" />
              <div>
                <p className="text-sm font-semibold text-charcoal">{t('story.founder', lang)}</p>
                <p className="text-xs text-warm-gray">{t('story.location', lang)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

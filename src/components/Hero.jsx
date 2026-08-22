import { MessageCircle, ArrowDown, Sparkles, Sun, Heart, Users, Star, Package } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const WA_URL =
  'https://wa.me/62xxxxxxxxxxx?text=Hello%20Admin%20by.dpl,%20I%20would%20like%20to%20consult%20about%20sizing%20and%20products'

const BADGES = [
  { icon: Sparkles, key: 'hero.badge1' },
  { icon: Sun,      key: 'hero.badge2' },
  { icon: Heart,    key: 'hero.badge3' },
]

const STATS = [
  { icon: Users,   valKey: 'hero.stat1Value', labelKey: 'hero.stat1Label' },
  { icon: Star,    valKey: 'hero.stat2Value', labelKey: 'hero.stat2Label' },
  { icon: Package, valKey: 'hero.stat3Value', labelKey: 'hero.stat3Label' },
]

export default function Hero() {
  const { lang } = useLang()

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100dvh)] items-center overflow-hidden bg-gradient-to-br from-cream via-sand/40 to-cream"
    >
      {/* Decorative circles */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-terracotta/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-emerald/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text column */}
          <div className="animate-fade-in-up text-center lg:text-left">
            {/* Badge row */}
            <div className="mb-6 flex flex-wrap justify-center gap-2 lg:justify-start">
              {BADGES.map(({ icon: Icon, key }) => (
                <span
                  key={key}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald/20 bg-white/70 px-3 py-1 text-xs font-medium text-emerald-dark shadow-sm backdrop-blur"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t(key, lang)}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
              {t('hero.title1', lang)}{' '}
              <span className="text-terracotta">{t('hero.title2', lang)}</span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-warm-gray sm:mt-6 sm:text-lg lg:mx-0">
              {t('hero.subtitle', lang)}
            </p>

            {/* Social proof counter */}
            <div className="stats-mobile mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-sand/80 pt-6 sm:mt-10 sm:gap-6 sm:justify-start sm:pt-8 lg:justify-start">
              {STATS.map(({ icon: Icon, valKey, labelKey }) => (
                <div key={valKey} className="flex items-center gap-2">
                  <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${valKey.includes('stat2') ? 'fill-amber-400 text-amber-400' : valKey.includes('stat3') ? 'text-terracotta' : 'text-emerald'}`} />
                  <div>
                    <p className="text-base font-bold text-charcoal sm:text-lg">{t(valKey, lang)}</p>
                    <p className="text-[10px] text-warm-gray sm:text-[11px]">{t(labelKey, lang)}</p>
                  </div>
                  {valKey !== 'hero.stat3Value' && <div className="stat-divider h-8 w-px bg-sand ml-3 sm:ml-4" />}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-col items-center gap-3 sm:mt-8 sm:flex-row sm:gap-4 lg:justify-start">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-emerald/25 transition hover:bg-emerald-dark hover:shadow-emerald-dark/30 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
              >
                <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                {t('hero.ctaPrimary', lang)}
              </a>
              <a
                href="#collections"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-charcoal/20 bg-transparent px-6 py-3.5 text-sm font-semibold text-charcoal transition hover:border-terracotta hover:text-terracotta sm:w-auto sm:px-8 sm:py-4 sm:text-base"
              >
                <ArrowDown className="h-4 w-4 sm:h-5 sm:w-5" />
                {t('hero.ctaSecondary', lang)}
              </a>
            </div>
          </div>

          {/* Visual column */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-3xl bg-gradient-to-br from-sand to-cream shadow-2xl shadow-charcoal/10 ring-1 ring-charcoal/5">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-10">
                <div className="h-40 w-40 rounded-full bg-terracotta/10" />
                <div className="h-24 w-24 rounded-full bg-emerald/10" />
                <p className="font-display text-center text-xl italic text-charcoal/40">
                  modesty, redefined.
                </p>
              </div>
              <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-terracotta/10 blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { ArrowUp, Instagram, MessageCircle } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const WA_URL =
  'https://wa.me/62xxxxxxxxxxx?text=Hello%20Admin%20by.dpl,%20I%20would%20like%20to%20consult%20about%20sizing%20and%20products'

export default function Footer() {
  const { lang } = useLang()
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-charcoal text-cream safe-area-bottom">
      {/* CTA banner */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-10 text-center sm:gap-6 sm:px-6 sm:py-14 lg:px-8">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t('footer.ctaTitle', lang)}</h2>
          <p className="max-w-md text-sm text-cream/70">{t('footer.ctaSub', lang)}</p>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald/25 transition hover:bg-emerald-dark">
            <MessageCircle className="h-5 w-5" />
            {t('footer.ctaBtn', lang)}
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-col items-center sm:items-start">
          <span className="font-display text-xl font-bold tracking-tight text-cream">by.dpl</span>
          <span className="text-[10px] uppercase tracking-widest text-cream/50">{t('nav.tagline', lang)}</span>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://instagram.com/by.dpl" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-terracotta hover:text-terracotta">
            <Instagram className="h-5 w-5" />
          </a>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-emerald hover:text-emerald">
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} by.dpl. {t('footer.copyright', lang)}.
          </span>
          <button onClick={scrollToTop} aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream/60 transition hover:bg-terracotta hover:text-white">
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}

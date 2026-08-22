import { useState } from 'react'
import { Menu, X, MessageCircle, Globe } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const NAV_LINKS = [
  { key: 'nav.home',        href: '#home' },
  { key: 'nav.collections', href: '#collections' },
  { key: 'nav.features',    href: '#features' },
  { key: 'nav.testimonials',href: '#testimonials' },
]

const WA_URL =
  'https://wa.me/62xxxxxxxxxxx?text=Hello%20Admin%20by.dpl,%20I%20would%20like%20to%20consult%20about%20sizing%20and%20products'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { lang, toggleLang } = useLang()

  return (
    <header className="bg-cream/95 backdrop-blur-md shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-none">
          <span className="font-display text-2xl font-bold tracking-tight text-emerald-dark">
            by.dpl
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-widest text-warm-gray">
            {t('nav.tagline', lang)}
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.key}>
              <a
                href={l.href}
                className="text-sm font-medium text-charcoal transition hover:text-terracotta"
              >
                {t(l.key, lang)}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions: lang toggle + CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-3 py-1.5 text-xs font-semibold text-charcoal transition hover:border-terracotta hover:text-terracotta"
          >
            <Globe className="h-3.5 w-3.5" />
            {lang === 'id' ? 'EN' : 'ID'}
          </button>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald/20 transition hover:bg-emerald-dark"
          >
            <MessageCircle className="h-4 w-4" />
            {t('nav.cta', lang)}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="inline-flex items-center justify-center rounded-lg p-2.5 text-charcoal transition hover:bg-sand md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-sand bg-cream px-4 pb-6 pt-4 md:hidden">
          <ul className="space-y-4">
            {NAV_LINKS.map((l) => (
              <li key={l.key}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-charcoal transition hover:text-terracotta"
                >
                  {t(l.key, lang)}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={toggleLang}
              className="flex items-center justify-center gap-1.5 rounded-full border border-sand bg-white py-2.5 text-sm font-semibold text-charcoal transition hover:border-terracotta"
            >
              <Globe className="h-4 w-4" />
              {lang === 'id' ? 'Switch to English' : 'Ganti ke Indonesia'}
            </button>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-emerald px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald/20 transition hover:bg-emerald-dark"
            >
              <MessageCircle className="h-4 w-4" />
              {t('nav.cta', lang)}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

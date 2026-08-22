import { ShieldCheck, Truck, RotateCcw, CreditCard } from 'lucide-react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const BADGES = [
  { icon: ShieldCheck, titleKey: 'trust.title1', subKey: 'trust.sub1' },
  { icon: Truck,       titleKey: 'trust.title2', subKey: 'trust.sub2' },
  { icon: RotateCcw,   titleKey: 'trust.title3', subKey: 'trust.sub3' },
  { icon: CreditCard,  titleKey: 'trust.title4', subKey: 'trust.sub4' },
]

export default function TrustBadges() {
  const [ref, visible] = useScrollReveal(0.1)
  const { lang } = useLang()

  return (
    <section ref={ref} className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal-stagger grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 ${visible ? 'revealed' : ''}`}>
          {BADGES.map(({ icon: Icon, titleKey, subKey }) => (
            <div
              key={titleKey}
              className="flex flex-col items-center rounded-xl border border-sand bg-white p-3 text-center shadow-sm sm:p-5"
            >
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald/10 text-emerald sm:mb-3 sm:h-11 sm:w-11">
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <p className="text-sm font-semibold text-charcoal">{t(titleKey, lang)}</p>
              <p className="mt-0.5 text-xs text-warm-gray">{t(subKey, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Truck, Gift, Clock } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { t } from '../i18n/translations'

const KEYS = ['announcement.freeShipping', 'announcement.limited', 'announcement.cod']
const ICONS = [Truck, Gift, Clock]

export default function AnnouncementBar() {
  const { lang } = useLang()
  const doubled = [...KEYS, ...KEYS]
  const doubledIcons = [...ICONS, ...ICONS]

  return (
    <div className="relative overflow-hidden bg-emerald-dark py-2 text-white">
      <div className="animate-marquee flex w-max whitespace-nowrap">
        {doubled.map((key, i) => {
          const Icon = doubledIcons[i]
          return (
            <span
              key={i}
              className="mx-8 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide sm:text-sm"
            >
              <Icon className="h-3.5 w-3.5" />
              {t(key, lang)}
              <span className="ml-6 text-white/30">|</span>
            </span>
          )
        })}
      </div>
    </div>
  )
}

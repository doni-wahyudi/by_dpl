import { MessageCircle } from 'lucide-react'

const WA_URL =
  'https://wa.me/62xxxxxxxxxxx?text=Hello%20Admin%20by.dpl,%20I%20would%20like%20to%20consult%20about%20sizing%20and%20products'

export default function FloatingWA() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="wa-pulse fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-110"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <MessageCircle className="h-7 w-7 fill-white" />
    </a>
  )
}

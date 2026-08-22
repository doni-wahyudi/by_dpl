import { createContext, useContext, useState } from 'react'

const LangContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('id')

  const toggleLang = () => setLang((l) => (l === 'id' ? 'en' : 'id'))

  return (
    <LangContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within <LanguageProvider>')
  return ctx
}

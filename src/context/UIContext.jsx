import { createContext, useContext, useMemo, useState } from 'react'

/**
 * حالة الواجهة المشتركة: البون مفتوح ولا لأ (على الموبايل)،
 * والصنف اللي نافذة تفاصيله مفتوحة.
 */
const UIContext = createContext(null)

export function UIProvider({ children }) {
  const [slipOpen, setSlipOpen] = useState(false)
  const [activeItem, setActiveItem] = useState(null)

  const value = useMemo(
    () => ({ slipOpen, setSlipOpen, activeItem, openItem: setActiveItem, closeItem: () => setActiveItem(null) }),
    [slipOpen, activeItem]
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI() {
  const context = useContext(UIContext)
  if (!context) throw new Error('useUI لازم تتنادى جوه <UIProvider>')
  return context
}

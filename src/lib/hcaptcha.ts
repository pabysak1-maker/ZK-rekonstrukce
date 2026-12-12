import { useEffect, useState } from 'react'

/**
 * hCaptcha — POUZE PŘÍPRAVA NA FRONTENDU.
 *
 * Tohle samo o sobě nic nechrání: token z prohlížeče je jen tvrzení, které musí
 * server ověřit proti https://api.hcaptcha.com/siteverify s tajným klíčem.
 * Dokud ověření na serveru není, dá se token obejít a spam projde.
 */
export const HCAPTCHA_SITEKEY = import.meta.env.VITE_HCAPTCHA_SITEKEY as
  | string
  | undefined

if (!HCAPTCHA_SITEKEY) {
  // Nezhazovat celý web — ale bez sitekey captcha nejde vykreslit, takže
  // tlačítko zůstane zamčené. To je bezpečný stav, ne tichá chyba.
  console.error(
    '[hCaptcha] Chybí VITE_HCAPTCHA_SITEKEY. Zkopíruj .env.example na .env a restartuj dev server.'
  )
}

/** Šířka viewportu, pod kterou se widget "normal" (303 px) nevejde do sloupce. */
const COMPACT_BELOW = 480

/**
 * Widget "normal" má 303 px na šířku. Na 320 px je vnitřek karty formuláře
 * ~208 px, takže se nevejde — pod 480 px se používá "compact" (164 px).
 */
export function useCompactCaptcha(): boolean {
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(`(max-width: ${COMPACT_BELOW}px)`).matches
  )

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${COMPACT_BELOW}px)`)
    const onChange = (e: MediaQueryListEvent) => setCompact(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return compact
}

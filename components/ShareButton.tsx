"use client"
import { useState } from 'react'
import { track } from '@vercel/analytics'

/**
 * Tasto unico di condivisione: sul telefono apre il menu nativo (WhatsApp, Instagram, Messaggi...),
 * dove non esiste copia il link. Traccia l'evento `Condivisione`, separato dai contatti.
 */
export default function ShareButton({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const native = typeof navigator.share === 'function'
    track('Condivisione', { canale: native ? 'nativo' : 'copia link' })
    if (native) {
      try {
        await navigator.share({ title, url })
      } catch {
        /* chiuso dall'utente */
      }
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Browser che bloccano gli appunti: il link si copia a mano dalla finestrella.
      window.prompt('Copia il link dell’articolo:', url)
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center gap-2.5 rounded-full bg-white py-3 pl-4 pr-5 text-sm font-semibold text-brand shadow-card ring-1 ring-black/5 transition-all hover:bg-brand hover:text-white active:scale-[0.96]"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        Condividi questo articolo
      </button>
      {copied ? (
        <span className="absolute right-0 top-full mt-2 whitespace-nowrap rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white" role="status">
          Link copiato ✓
        </span>
      ) : null}
    </div>
  )
}

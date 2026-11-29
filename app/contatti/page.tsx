import MapEmbed from '@/components/MapEmbed'
import ContactForm from '@/components/ContactForm'
import { getWhatsAppUrl, WHATSAPP_BASE_URL, INSTAGRAM_URL, EMAIL, PHONE, PHONE_2, ADDRESS } from '@/lib/constants'

export const metadata = {
  alternates: { canonical: '/contatti' },
  title: 'Contatti — Prenota il tuo trattamento',
  description:
    'Contatta il Centro Riflessologia a San Bonifacio (VR): telefono, WhatsApp, email e mappa. Prenota il tuo massaggio di riflessologia plantare a Verona e provincia.',
  keywords: ['Contatti', 'Prenotazione', 'Riflessologia plantare', 'San Bonifacio', 'Verona', 'WhatsApp'],
}

export default function ContattiPage() {
  return (
    <div className="container py-14">
      <h1 className="font-display text-4xl font-semibold text-brand md:text-5xl">Contatti</h1>
      <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
        <div className="card">
          <h2 className="text-xl font-semibold text-brand">Centro Riflessologia — Paganotto Danya</h2>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li>
              <span className="font-semibold">Telefono:</span>{' '}
              <a className="whitespace-nowrap underline" href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a>
              {' · '}
              <a className="whitespace-nowrap underline" href={`tel:${PHONE_2.replace(/\s/g, '')}`}>{PHONE_2}</a>
            </li>
            <li>
              <span className="font-semibold">WhatsApp:</span>{' '}
              <a className="underline" href={WHATSAPP_BASE_URL}>Scrivi su WhatsApp</a>
            </li>
            <li>
              <span className="font-semibold">Email:</span>{' '}
              <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <span className="font-semibold">Instagram:</span>{' '}
              <a className="underline" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@centro_riflessologia_sanbo</a>
            </li>
            <li>
              <span className="font-semibold">Indirizzo:</span> {ADDRESS}
            </li>
            <li>
              <span className="font-semibold">P.IVA:</span> 04891460232
            </li>
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a className="btn-whatsapp w-full text-center sm:w-auto" href={getWhatsAppUrl('Ciao Danya, vorrei prenotare un appuntamento.')}>Prenota su WhatsApp</a>
            <a
              className="btn-instagram w-full text-center sm:w-auto"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
            >
              Scrivi su Instagram
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-card">
          <MapEmbed />
        </div>
      </div>

      <div className="mt-12">
        <ContactForm />
      </div>
    </div>
  )
}

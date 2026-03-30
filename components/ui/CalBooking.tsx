'use client'

import { useEffect, useRef } from 'react'

// ─── CAL.COM BOOKING EMBED ────────────────────────────────────
// Usage:
// <CalBooking calLink="practitioner-handle/30min" />
//
// Find the calLink in the Cal.com dashboard under Embed
// Format: username/event-type-slug

interface CalBookingProps {
  calLink: string           // e.g. "dr-sarah-mitchell/initial-consultation"
  className?: string
}

export function CalBooking({ calLink, className }: CalBookingProps) {
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    // Load Cal.com embed script
    const script = document.createElement('script')
    script.src = 'https://app.cal.com/embed/embed.js'
    script.async = true

    script.onload = () => {
      // @ts-ignore
      if (window.Cal) {
        // @ts-ignore
        window.Cal('init', { origin: 'https://app.cal.com' })
        // @ts-ignore
        window.Cal('inline', {
          elementOrSelector: '#cal-booking-embed',
          calLink,
          layout: 'month_view',
        })
        // @ts-ignore
        window.Cal('ui', {
          styles: { branding: { brandColor: 'var(--color-accent)' } },
          hideEventTypeDetails: false,
          layout: 'month_view',
        })
      }
    }

    document.head.appendChild(script)
  }, [calLink])

  return (
    <div
      id="cal-booking-embed"
      className={className}
      style={{ minHeight: '600px', width: '100%' }}
    />
  )
}

// ─── CAL.COM POPUP BUTTON ─────────────────────────────────────
// Alternative: button that opens Cal.com in a popup
// Usage: <CalPopupButton calLink="username/event" label="Book now" />

interface CalPopupButtonProps {
  calLink: string
  label: string
  className?: string
}

export function CalPopupButton({
  calLink,
  label,
  className,
}: CalPopupButtonProps) {
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    const script = document.createElement('script')
    script.src = 'https://app.cal.com/embed/embed.js'
    script.async = true
    script.onload = () => {
      // @ts-ignore
      if (window.Cal) {
        // @ts-ignore
        window.Cal('init', { origin: 'https://app.cal.com' })
      }
    }
    document.head.appendChild(script)
  }, [])

  return (
    <button
      data-cal-link={calLink}
      data-cal-config='{"layout":"month_view"}'
      className={className}
    >
      {label}
    </button>
  )
}

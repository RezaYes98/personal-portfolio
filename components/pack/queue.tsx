'use client'

import { Collapsible } from '@base-ui/react/collapsible'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { useSelectedLayoutSegment } from 'next/navigation'
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'

export interface QueueItem {
  slug: string
  name: string
  company: string
  year: string
  image: StaticImageData
}

// Below this width the list floats over the page instead of sitting beside it.
// Keep in step with the queue media queries in pack.css.
const DOCKED = '(min-width: 1180px)'
const isDocked = () => matchMedia(DOCKED).matches
const onWidth = (notify: () => void) => {
  const query = matchMedia(DOCKED)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

// Survives a visit to another page, not a reload.
let remembered = true

function Row({ item, current, onPick }: { item: QueueItem; current?: boolean; onPick: () => void }) {
  return (
    <li>
      <Link
        href={`/case-studies/${item.slug}`}
        aria-current={current ? 'page' : undefined}
        onClick={onPick}
        className="queue-row"
      >
        <Image src={item.image} alt="" sizes="44px" className="queue-thumb" />
        <span>
          <span className="t-card-title block">{item.name}</span>
          <span className="t-micro block text-smoke">
            {item.company}, {item.year}
          </span>
        </span>
      </Link>
    </li>
  )
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="t-micro queue-label text-smoke">{label}</h2>
      <ul>{children}</ul>
    </section>
  )
}

export function QueueShell({ items, children }: { items: QueueItem[]; children: ReactNode }) {
  const slug = useSelectedLayoutSegment()
  const root = useRef<HTMLDivElement>(null)
  // Null on the server. CSS picks the right state for the width until then.
  const docked = useSyncExternalStore<boolean | null>(onWidth, isDocked, () => null)
  const [pinned, setPinned] = useState(remembered)
  const [floating, setFloating] = useState(false)
  const open = docked === false ? floating : pinned

  const change = (value: boolean) => {
    if (docked === false) {
      setFloating(value)
      return
    }
    remembered = value
    setPinned(value)
  }

  // Floating over the page, the list closes on Escape or a tap outside it.
  useEffect(() => {
    if (docked !== false || !floating) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation() // the pack also listens for Escape
      setFloating(false)
    }
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setFloating(false)
    }
    document.addEventListener('keydown', onKey, true)
    document.addEventListener('pointerdown', onPointer, true)
    return () => {
      document.removeEventListener('keydown', onKey, true)
      document.removeEventListener('pointerdown', onPointer, true)
    }
  }, [docked, floating])

  const picked = () => setFloating(false)

  const at = Math.max(0, items.findIndex((item) => item.slug === slug))
  const upcoming = items.slice(at + 1)
  const earlier = items.slice(0, at)

  return (
    <div className="pack-shell" data-queue={docked === null ? 'auto' : open ? 'open' : 'closed'}>
      {children}
      <Collapsible.Root
        ref={root}
        open={open}
        onOpenChange={change}
        render={<aside aria-label="Case studies" />}
      >
        <Collapsible.Trigger className="queue-toggle pill bg-taupe text-ink hover:bg-stone">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="m6 3.5 4.5 4.5L6 12.5" /> : <path d="M2 4h12M2 8h12M2 12h7" />}
          </svg>
          {open ? 'Hide' : 'Next up'}
          {open && <span className="sr-only"> the case study list</span>}
        </Collapsible.Trigger>
        <Collapsible.Panel keepMounted className="queue-panel">
          <Group label="Now reading">
            <Row item={items[at]} current onPick={picked} />
          </Group>
          {upcoming.length > 0 && (
            <Group label="Next up">
              {upcoming.map((item) => (
                <Row key={item.slug} item={item} onPick={picked} />
              ))}
            </Group>
          )}
          {earlier.length > 0 && (
            <Group label="Earlier in the list">
              {earlier.map((item) => (
                <Row key={item.slug} item={item} onPick={picked} />
              ))}
            </Group>
          )}
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  )
}

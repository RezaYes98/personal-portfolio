'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Pack } from '@/lib/packs'

interface PackScene {
  open: () => void
  turn: (dir: number) => void
  seal: () => void
  destroy: () => void
  debug: () => unknown
}

interface PackViewerProps {
  pack: Pack
  title: string
  description: string
  next: { slug: string; name: string }
}

export function PackViewer({ pack, title, description, next }: PackViewerProps) {
  const host = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const scene = useRef<PackScene | null>(null)
  const openButton = useRef<HTMLButtonElement>(null)
  const nextButton = useRef<HTMLButtonElement>(null)
  const handOff = useRef(false)
  // -1 is the sealed pack, otherwise the card on top
  const [card, setCard] = useState(-1)
  const [mode, setMode] = useState<'loading' | '3d' | 'text'>('loading')
  const [touch, setTouch] = useState(false)
  const count = pack.cards.length
  const isOpen = card >= 0

  useEffect(() => {
    let cancelled = false
    setTouch(matchMedia('(hover: none)').matches)
    const start = async () => {
      const css = getComputedStyle(document.body)
      const inter = css.getPropertyValue('--font-inter') || 'sans-serif'
      const mono = css.getPropertyValue('--font-ibm-plex-mono') || 'monospace'
      const [{ createPack }] = await Promise.all([
        import('./scene'),
        ...[`300 40px ${inter}`, `400 40px ${inter}`, `500 40px ${inter}`, `400 40px ${mono}`].map((f) =>
          document.fonts.load(f),
        ),
      ])
      if (cancelled || !host.current || !stage.current) return
      scene.current = createPack(host.current, stage.current, {
        pack,
        fonts: { inter, mono },
        reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
        onCard: setCard,
        onLost: (at: number) => {
          scene.current = null
          setCard(at)
          setMode('text')
        },
      }) as PackScene
      if (process.env.NODE_ENV !== 'production') Object.assign(window, { __pack: scene.current })
      setMode('3d')
    }
    // A download that hangs never rejects, so give up on 3D after a while.
    const giveUp = setTimeout(() => {
      cancelled = true
      setMode('text')
    }, 4000)
    start()
      .catch(() => {
        if (!cancelled) setMode('text')
      })
      .finally(() => clearTimeout(giveUp))
    return () => {
      cancelled = true
      clearTimeout(giveUp)
      scene.current?.destroy()
      scene.current = null
    }
  }, [pack])

  const open = useCallback(() => {
    handOff.current = true
    if (scene.current) scene.current.open()
    else setCard(0)
  }, [])
  const turn = useCallback(
    (dir: number) => {
      if (scene.current) scene.current.turn(dir)
      else setCard((c) => (c < 0 ? c : (c + dir + count) % count))
    },
    [count],
  )
  const seal = useCallback(() => {
    handOff.current = true
    if (scene.current) scene.current.seal()
    else setCard(-1)
  }, [])

  // When a control the visitor used disappears, hand focus to its replacement.
  // Tearing by hand never touched a control, so it moves nothing.
  useEffect(() => {
    if (!handOff.current) return
    handOff.current = false
    const target = isOpen ? nextButton.current : openButton.current
    target?.focus({ preventScroll: true })
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowRight') turn(1)
      if (e.key === 'ArrowLeft') turn(-1)
      if (e.key === 'Escape') seal()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [isOpen, seal, turn])

  return (
    <div ref={host} className="pack-page" data-mode={mode}>
      <noscript>
        <style>
          {'@layer base{.pack-page .pack-detail[hidden]{display:block!important;margin-top:48px}}.pack-controls{display:none!important}'}
        </style>
      </noscript>

      <Link href="/packs" className="pack-back pill bg-taupe text-ink hover:bg-stone">
        ← All packs
      </Link>

      <div ref={stage} className="pack-stage" />

      <div className="pack-text" aria-live="polite">
        <section hidden={isOpen}>
          <p className="t-meta text-smoke">
            {pack.company}, {pack.year}
          </p>
          <h1 className="t-display my-4">{title}</h1>
          <p className="t-body max-w-[52ch] text-smoke">{description}</p>
        </section>

        {pack.cards.map((c, i) => (
          <section key={c.kicker} hidden={card !== i} className="pack-detail">
            <p className="t-meta text-smoke">{c.kicker}</p>
            <h2 className="t-display mb-8 mt-4">{c.head}</h2>
            <dl className="grid gap-6">
              {c.facts.map(([term, text]) => (
                <div key={term}>
                  <dt className="t-sub">{term}</dt>
                  <dd className="t-body text-smoke">{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <p className="t-body mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <Link
            href={`/case-studies/${pack.slug}`}
            className="underline decoration-smoke underline-offset-4 hover:decoration-ink"
          >
            Read the case study
          </Link>
          <Link
            href={`/packs/${next.slug}`}
            className="underline decoration-smoke underline-offset-4 hover:decoration-ink"
          >
            Next pack: {next.name}
          </Link>
        </p>
      </div>

      <div className="pack-controls">
        {!isOpen && (
          <>
            <p className="t-meta text-smoke">
              {mode === '3d' && (touch ? 'Swipe across the top, or tap' : 'Drag across the top, or click')}
            </p>
            <button
              ref={openButton}
              type="button"
              onClick={open}
              disabled={mode === 'loading'}
              className="pill pack-button bg-ink text-eggshell hover:bg-graphite"
            >
              Open the pack
            </button>
          </>
        )}
        {isOpen && (
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => turn(-1)} aria-label="Previous card" className="pill pack-button bg-taupe hover:bg-stone">
              ←
            </button>
            <span className="t-meta min-w-16 text-center text-smoke">
              {card + 1} of {count}
            </span>
            <button ref={nextButton} type="button" onClick={() => turn(1)} aria-label="Next card" className="pill pack-button bg-taupe hover:bg-stone">
              →
            </button>
            <button type="button" onClick={seal} className="pill pack-button bg-taupe hover:bg-stone">
              Close pack
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

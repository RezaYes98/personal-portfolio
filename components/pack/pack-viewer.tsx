'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { FigureDialog } from '@/components/figure-lightbox'
import type { Fact, Pack } from '@/lib/packs'
import './pack.css'

interface PackScene {
  open: () => void
  turn: (dir: number) => void
  restart: () => void
  seal: () => void
  destroy: () => void
  debug: () => unknown
}

interface PackViewerProps {
  pack: Pack
  title: string
  description: string
  /** Null on the last case study, so the set has an end too. */
  next: { slug: string; name: string } | null
}

const link = 'underline decoration-smoke underline-offset-4 hover:decoration-ink'

function Facts({ items }: { items: Fact[] }) {
  return (
    <dl className="pack-facts">
      {items.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd className="text-smoke">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

export function PackViewer({ pack, title, description, next }: PackViewerProps) {
  const host = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const scene = useRef<PackScene | null>(null)
  const openButton = useRef<HTMLButtonElement>(null)
  const nextButton = useRef<HTMLButtonElement>(null)
  const againButton = useRef<HTMLButtonElement>(null)
  const usedControl = useRef(false)
  // -1 is the sealed pack, otherwise the card on top
  const [card, setCard] = useState(-1)
  const [mode, setMode] = useState<'loading' | '3d' | 'text'>('loading')
  const [touch, setTouch] = useState(false)
  const last = pack.cards.length - 1
  const isOpen = card >= 0
  const isLast = card === last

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
    usedControl.current = true
    if (scene.current) scene.current.open()
    else setCard(0)
  }, [])
  const turn = useCallback(
    (dir: number) => {
      usedControl.current = true
      if (scene.current) scene.current.turn(dir)
      else setCard((c) => (c < 0 ? c : Math.min(last, Math.max(0, c + dir))))
    },
    [last],
  )
  const restart = useCallback(() => {
    usedControl.current = true
    if (scene.current) scene.current.restart()
    else setCard(0)
  }, [])
  const seal = useCallback(() => {
    usedControl.current = true
    if (scene.current) scene.current.seal()
    else setCard(-1)
  }, [])

  // Every card starts at its top. When the control a visitor used disappears,
  // focus moves to its replacement. Tearing or swiping by hand moves no focus.
  const shown = useRef(card)
  useEffect(() => {
    if (shown.current === card) return
    shown.current = card
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!usedControl.current) return
    usedControl.current = false
    const active = document.activeElement
    const lost = !active || active === document.body || (active as HTMLButtonElement).disabled
    if (!lost) return
    const target = card < 0 ? openButton : card === last ? againButton : nextButton
    target.current?.focus({ preventScroll: true })
  }, [card, last])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (document.querySelector('[role="dialog"]')) return // an enlarged figure owns the keys
      if (e.key === 'ArrowRight') turn(1)
      if (e.key === 'ArrowLeft') turn(-1)
      if (e.key === 'Escape') seal()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [isOpen, seal, turn])

  return (
    <div ref={host} className="pack-page" data-mode={mode} data-open={isOpen}>
      <noscript>
        <style>
          {'@layer base{.pack-page .pack-detail[hidden]{display:block!important;margin-top:64px}}.pack-controls{display:none!important}'}
        </style>
      </noscript>

      <Link href="/case-studies" className="pack-back pill bg-taupe text-ink hover:bg-stone">
        ← Case studies
      </Link>

      <div ref={stage} className="pack-stage" />

      <p className="sr-only" role="status">
        {isOpen && `Card ${card + 1} of ${last + 1}. ${pack.cards[card].head}`}
      </p>

      <article className="pack-text">
        <section hidden={isOpen} className="pack-intro">
          <p className="t-meta text-smoke">
            {pack.company}, {pack.year}
          </p>
          <h1 className="t-display my-4">{title}</h1>
          <p className="t-body text-smoke">{description}</p>
          <Facts items={pack.meta} />
          {pack.note && <p className="mt-6 text-sm text-smoke">{pack.note}</p>}
        </section>

        {pack.cards.map((c, i) => (
          <section key={c.kicker} hidden={card !== i} className="pack-detail">
            <p className="t-meta text-smoke">{c.kicker}</p>
            <h2 className="t-page mb-6 mt-3">{c.head}</h2>
            {c.body.map((text) => (
              <p key={text} className="t-body mb-4">
                {text}
              </p>
            ))}
            {c.facts && <Facts items={c.facts} />}
            {c.figure && (
              <figure className="mt-8">
                <FigureDialog
                  src={c.figure.src}
                  alt={c.figure.caption}
                  fluid={{ width: c.figure.width, height: c.figure.height }}
                />
                <figcaption className="mt-3 text-sm text-smoke">{c.figure.caption}</figcaption>
              </figure>
            )}
            {c.next && (
              <>
                <h3 className="t-entry mt-10">What I would improve next</h3>
                <Facts items={c.next} />
              </>
            )}
            {i === last && (
              <footer className="pack-end">
                <p className="t-meta text-smoke">End of the {pack.name} case study</p>
                <p className="t-body mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {next && (
                    <Link href={`/case-studies/${next.slug}`} className={link}>
                      Next case study: {next.name}
                    </Link>
                  )}
                  <Link href="/case-studies" className={link}>
                    All case studies
                  </Link>
                </p>
              </footer>
            )}
          </section>
        ))}
      </article>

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
              Open the case study
            </button>
          </>
        )}
        {isOpen && (
          <>
            <div className="pack-progress" aria-hidden="true">
              {pack.cards.map((c, i) => (
                <span key={c.kicker} data-read={i <= card} />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => turn(-1)}
                disabled={card === 0}
                aria-label="Previous card"
                className="pill pack-button bg-taupe hover:bg-stone"
              >
                ←
              </button>
              <span className="t-meta min-w-16 text-center text-smoke">
                {card + 1} of {last + 1}
              </span>
              {isLast ? (
                <button
                  ref={againButton}
                  type="button"
                  onClick={restart}
                  className="pill pack-button bg-ink text-eggshell hover:bg-graphite"
                >
                  Read again
                </button>
              ) : (
                <>
                  <button
                    ref={nextButton}
                    type="button"
                    onClick={() => turn(1)}
                    aria-label="Next card"
                    className="pill pack-button bg-ink text-eggshell hover:bg-graphite"
                  >
                    →
                  </button>
                  <button type="button" onClick={seal} className="pill pack-button bg-taupe hover:bg-stone">
                    Close
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

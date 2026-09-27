'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export interface CoverItem {
  imageSrc: string
  alt: string
}

interface CoversHoverProps {
  items: CoverItem[]
  children: ReactNode
}

/**
 * Hover-follow cover preview wrapping the case-study list rows.
 * Caller renders rows with data-cover-index={i}; this component provides
 * the mousemove container + floating 640x280 preview.
 * rAF-lerped follow (no new package, §12 precedent), transform/opacity
 * only, clamped to viewport with 16px inset, hidden on touch +
 * reduced-motion, preview aria-hidden decorative.
 */
export function CoversHover({ items, children }: CoversHoverProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const floatRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = listRef.current
    const float = floatRef.current
    const strip = stripRef.current
    if (!list || !float || !strip) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return

    const rows = Array.from(
      list.querySelectorAll<HTMLElement>('[data-cover-index]'),
    )
    if (rows.length === 0) return

    let tx = 0
    let ty = 0
    let x = 0
    let y = 0
    let raf = 0
    let visible = false

    const inset = 16
    const halfW = 320
    const halfH = 140
    const render = () => {
      const cx = Math.max(
        halfW + inset,
        Math.min(window.innerWidth - halfW - inset, tx),
      )
      const cy = Math.max(
        halfH + inset,
        Math.min(window.innerHeight - halfH - inset, ty),
      )
      x += (cx - x) * 0.16
      y += (cy - y) * 0.16
      float.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -58%) scale(${visible ? 1 : 0.92})`
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
    }

    const show = (index: number) => {
      visible = true
      float.style.opacity = '1'
      strip.style.transform = `translateY(${-index * 280}px)`
    }

    const hide = () => {
      visible = false
      float.style.opacity = '0'
    }

    const cleanups: Array<() => void> = []
    rows.forEach((row) => {
      const index = Number(row.dataset.coverIndex ?? 0)
      const enter = (e: MouseEvent) => {
        tx = e.clientX
        ty = e.clientY
        x = tx
        y = ty
        show(index)
      }
      row.addEventListener('mouseenter', enter)
      row.addEventListener('mousemove', onMove)
      row.addEventListener('mouseleave', hide)
      cleanups.push(() => {
        row.removeEventListener('mouseenter', enter)
        row.removeEventListener('mousemove', onMove)
        row.removeEventListener('mouseleave', hide)
      })
    })

    return () => {
      cancelAnimationFrame(raf)
      cleanups.forEach((fn) => fn())
    }
  }, [items.length])

  return (
    <>
      <div ref={listRef} className="space-y-8">
        {children}
      </div>
      <div
        ref={floatRef}
        aria-hidden="true"
        className="covers-float pointer-events-none fixed left-0 top-0 z-50 hidden opacity-0 md:block"
      >
        <div className="h-[280px] w-[640px] overflow-hidden rounded-xl border border-[#333] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.45)]">
          <div ref={stripRef} className="covers-strip flex flex-col">
            {items.map((item) => (
              <img
                key={item.imageSrc}
                src={item.imageSrc}
                alt=""
                width={640}
                height={280}
                loading="lazy"
                draggable={false}
                className="h-[280px] w-[640px] shrink-0 select-none"
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

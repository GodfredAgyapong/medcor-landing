import { useCallback, useEffect, useRef, useState } from 'react'
import PackageCard from './PackageCard'

/*
 * How far each card sits from the one in front of it. The panel is 835px and
 * a card is 418px, which leaves 208px either side; two cards back at 68px
 * each is the widest fan that stays inside it once rotation has widened the
 * box. Wireframe 4 lines the cards up on their bottom edge, so they are
 * anchored there and turned about it.
 */
const STEP_X = 68
const STEP_ROTATE = 4
const STEP_SCALE = 0.06
const VISIBLE = 2
/* How far a drag has to travel before it turns the card. */
const THRESHOLD = 50
/* Past this, the gesture was a drag and any click it ends on is swallowed. */
const DRAG_SLOP = 5
/* A trackpad sends a flurry of wheel events; one card per flurry. */
const WHEEL_GAP = 350

/**
 * The nine packages, held like a hand of cards.
 *
 * The card in front is upright and sharp; the ones behind fan out to either
 * side, turned and stepped back.
 *
 * It can be turned four ways, because people reach for all of them: drag it
 * with a mouse or a finger, swipe horizontally on a trackpad, press the
 * arrow keys, or click a card behind to bring it forward. A drag may start
 * anywhere on a card, the button included — that strip is 342px wide and is
 * the most natural place to grab, so instead of ignoring it the click is
 * swallowed when the pointer actually travelled.
 */
export default function PackageDeck({ packages, activeIndex, onActiveChange, onSelect }) {
  const [drag, setDrag] = useState(0)
  const [dragging, setDragging] = useState(false)
  const pointer = useRef(null)
  const justDragged = useRef(false)
  const wheelAt = useRef(0)
  const frameRef = useRef(null)

  const move = useCallback(
    (delta) => {
      const next = Math.min(packages.length - 1, Math.max(0, activeIndex + delta))
      if (next !== activeIndex) onActiveChange(next)
    },
    [activeIndex, packages.length, onActiveChange],
  )

  useEffect(() => {
    const node = frameRef.current
    if (!node) return undefined

    const onKey = (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
    }

    // Horizontal trackpad swipe. Registered here rather than as a prop so it
    // can be non-passive and keep the page from scrolling sideways with it.
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      const now = Date.now()
      if (Math.abs(event.deltaX) < 8 || now - wheelAt.current < WHEEL_GAP) return
      wheelAt.current = now
      move(event.deltaX > 0 ? 1 : -1)
    }

    node.addEventListener('keydown', onKey)
    node.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      node.removeEventListener('keydown', onKey)
      node.removeEventListener('wheel', onWheel)
    }
  }, [move])

  /*
   * The pointer is captured on the first real movement, never on the press.
   * Capturing on pointerdown retargets the click that follows to this
   * element, which silently kills every button inside the deck.
   */
  const onPointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return
    pointer.current = { id: event.pointerId, x: event.clientX, captured: false }
    justDragged.current = false
  }

  const onPointerMove = (event) => {
    if (!pointer.current || pointer.current.id !== event.pointerId) return
    const dx = event.clientX - pointer.current.x
    if (!pointer.current.captured && Math.abs(dx) > DRAG_SLOP) {
      pointer.current.captured = true
      justDragged.current = true
      setDragging(true)
      event.currentTarget.setPointerCapture?.(event.pointerId)
    }
    if (pointer.current.captured) setDrag(dx)
  }

  const endDrag = (event) => {
    if (!pointer.current || pointer.current.id !== event.pointerId) return
    const { x, captured } = pointer.current
    const dx = event.clientX - x
    pointer.current = null
    if (captured) {
      event.currentTarget.releasePointerCapture?.(event.pointerId)
      setDragging(false)
      setDrag(0)
    }
    if (Math.abs(dx) > THRESHOLD) move(dx < 0 ? 1 : -1)
  }

  // A drag that finishes over the button must not also press it.
  const onClickCapture = (event) => {
    if (!justDragged.current) return
    justDragged.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <div
      ref={frameRef}
      tabIndex={0}
      role="group"
      aria-label="Choose a care package"
      className={`relative h-[494px] w-full touch-pan-y select-none ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={onClickCapture}
      onDragStart={(event) => event.preventDefault()}
    >
      {packages.map((pkg, index) => {
        const offset = index - activeIndex
        if (Math.abs(offset) > VISIBLE) return null

        const isActive = offset === 0
        // While dragging, the whole fan leans with the pointer.
        const lean = drag / 12
        const x = offset * STEP_X + (isActive ? drag : drag / 3)
        const rotate = offset * STEP_ROTATE + lean
        const scale = 1 - Math.abs(offset) * STEP_SCALE

        return (
          <div
            key={pkg.id}
            aria-hidden={isActive ? undefined : 'true'}
            onClick={isActive ? undefined : () => onActiveChange(index)}
            style={{
              transform: `translateX(calc(-50% + ${x}px)) rotate(${rotate}deg) scale(${scale})`,
              zIndex: VISIBLE - Math.abs(offset),
              opacity: 1 - Math.abs(offset) * 0.18,
              transition: dragging
                ? 'none'
                : 'transform 0.35s cubic-bezier(0.2, 0.6, 0.2, 1), opacity 0.35s',
            }}
            className={`absolute bottom-0 left-1/2 w-[418px] origin-bottom ${
              isActive ? '' : 'cursor-pointer'
            }`}
          >
            <PackageCard
              pkg={pkg}
              interactive={isActive}
              actionLabel="Select Package"
              onAction={isActive ? onSelect : undefined}
              className="w-full shadow-[0_18px_40px_rgba(17,35,20,0.18)]"
            />
          </div>
        )
      })}
    </div>
  )
}

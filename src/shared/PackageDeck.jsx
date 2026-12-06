import { useEffect, useRef, useState } from 'react'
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
const THRESHOLD = 70

/**
 * The nine packages, held like a hand of cards.
 *
 * The card in front is upright and sharp; the ones behind fan out to either
 * side, turned and stepped back. Drag, the arrow keys, or a click on a card
 * behind brings it forward, and the button on the front card selects it.
 */
export default function PackageDeck({ packages, activeIndex, onActiveChange, onSelect }) {
  const [drag, setDrag] = useState(0)
  const pointer = useRef(null)
  const frameRef = useRef(null)

  const move = (delta) => {
    const next = Math.min(packages.length - 1, Math.max(0, activeIndex + delta))
    if (next !== activeIndex) onActiveChange(next)
  }

  useEffect(() => {
    const node = frameRef.current
    if (!node) return undefined
    const onKey = (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
    }
    node.addEventListener('keydown', onKey)
    return () => node.removeEventListener('keydown', onKey)
  })

  const onPointerDown = (event) => {
    // Let the button on the front card take its own clicks.
    if (event.target.closest('button')) return
    pointer.current = { id: event.pointerId, x: event.clientX }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event) => {
    if (!pointer.current || pointer.current.id !== event.pointerId) return
    setDrag(event.clientX - pointer.current.x)
  }

  const endDrag = (event) => {
    if (!pointer.current || pointer.current.id !== event.pointerId) return
    const dx = event.clientX - pointer.current.x
    pointer.current = null
    setDrag(0)
    if (Math.abs(dx) > THRESHOLD) move(dx < 0 ? 1 : -1)
  }

  return (
    <div
      ref={frameRef}
      tabIndex={0}
      role="group"
      aria-label="Choose a care package"
      className="relative h-[494px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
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
              transition: pointer.current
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

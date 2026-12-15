import { useCallback, useRef, useState } from "react"
import type { KeyboardEvent, PointerEvent } from "react"

type Props = {
  before: string
  after: string
  beforeAlt: string
  afterAlt: string
  beforeLabel?: string
  afterLabel?: string
  /** Where the divider starts, in % from the left. */
  initial?: number
  className?: string
  /** Classes for both images. Default "object-cover" fills the box and crops.
      Use "object-contain" + padding for transparent images on a background colour. */
  imageClassName?: string
}

// The little curved notch at the top and bottom of the divider.
// It's drawn in the page colour so it looks "cut out" of the images.
function Notch({ className = "" }: { className?: string }) {
  return (
    <svg
      width="28"
      height="8"
      viewBox="0 0 28 8"
      aria-hidden
      className={`pointer-events-none absolute left-0 z-2 -translate-x-1/2 fill-background ${className}`}
    >
      {/* Two 8px curves (matching the box's rounded-lg) with a 12px gap for the bar. */}
      <path d="M28 0C23.5817 0 20 3.58172 20 8H8C8 3.58172 4.41828 0 0 0H28Z" />
    </svg>
  )
}

const clamp = (n: number) => Math.min(100, Math.max(0, n))

// Two images on top of each other. Dragging the divider (or clicking anywhere)
// reveals more of the "before" image on the left and the "after" image on the right.
function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
  beforeLabel = "Before",
  afterLabel = "After",
  initial = 50,
  className = "",
  imageClassName = "object-cover",
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(initial)
  const [dragging, setDragging] = useState(false)

  const moveTo = useCallback((clientX: number) => {
    const box = containerRef.current?.getBoundingClientRect()
    if (!box) return
    setPosition(clamp(((clientX - box.left) / box.width) * 100))
  }, [])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    moveTo(e.clientX)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging) moveTo(e.clientX)
  }

  const stopDragging = () => setDragging(false)

  // Arrow keys move 5%, Shift + arrow 10%, Home/End jump to the edges.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 5
    const keys: Record<string, number> = {
      ArrowLeft: position - step,
      ArrowDown: position - step,
      ArrowRight: position + step,
      ArrowUp: position + step,
      Home: 0,
      End: 100,
    }
    if (e.key in keys) {
      e.preventDefault()
      setPosition(clamp(keys[e.key]))
    }
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      // touch-pan-y: on phones a vertical swipe still scrolls the page,
      // a horizontal one moves the slider.
      className={`relative cursor-col-resize touch-pan-y overflow-hidden rounded-lg select-none ${className}`}
    >
      {/* After (right side) sits underneath and sets the height */}
      <img
        src={after}
        alt={afterAlt}
        draggable={false}
        className={`block h-full w-full ${imageClassName}`}
      />

      {/* Before (left side) on top, clipped at the divider */}
      <img
        src={before}
        alt={beforeAlt}
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className={`absolute inset-0 h-full w-full ${imageClassName}`}
      />

      {/* Labels */}
      <span className="pointer-events-none absolute top-3 left-3 z-3 rounded-md border border-white/20 bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm lg:top-4 lg:left-4">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 z-3 rounded-md border border-white/20 bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm lg:top-4 lg:right-4">
        {afterLabel}
      </span>

      {/* Divider: bar, notches and grip. Keyboard users focus it like a slider. */}
      <div
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${beforeLabel}`}
        onKeyDown={onKeyDown}
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 z-1 w-0 outline-none focus-visible:[&>.bar]:ring-2 focus-visible:[&>.bar]:ring-ring"
      >
        <div className="bar absolute inset-y-0 left-0 w-3 -translate-x-1/2 bg-background" />
        <Notch className="top-0" />
        <Notch className="bottom-0 rotate-180" />
        <div
          className={`absolute top-1/2 left-0 z-3 h-8 w-1 -translate-1/2 rounded-full bg-border transition-transform ${
            dragging ? "scale-y-125" : ""
          }`}
        />
      </div>
    </div>
  )
}

export default BeforeAfterSlider

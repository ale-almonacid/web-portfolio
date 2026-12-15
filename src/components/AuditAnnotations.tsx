import { useState } from "react"
import type { ReactNode } from "react"
import { ChevronDown, CircleX, Eye, EyeOff } from "lucide-react"

export type AuditIssue = {
  title: string
  description: string
  /** Where the issue is on the screenshot, in % of the image (0–100). */
  dot: { x: number; y: number }
  /** Desktop: top of the label in Figma px (frame is 1038 × 595), and its width. */
  labelTop: number
  labelWidth: number
  /** Desktop: optional extra corner for the connector, in Figma px, so it can
      go around content instead of straight through it. */
  bend?: { x: number; y: number }
  /** Mobile: tooltip above or below the dot, and which side of the dot it sits on. */
  mobile: {
    placement: "top" | "bottom"
    align: "start" | "center" | "end"
    /** Optional: point the mobile tooltip at a different height than the
        desktop dot (in % of the image), e.g. the bottom edge of a button. */
    y?: number
  }
}

type Props = {
  image: string
  imageAlt: string
  badge: string
  summaryTitle: ReactNode
  summaryText: string
  issues: AuditIssue[]
}

// Desktop layout is drawn on the same grid as the Figma frame (1038 × 595 px)
// and converted to %, so the whole diagram scales with its width.
const FRAME = { w: 1038, h: 595 }
const PHONE = { left: 169, top: 45.28, w: 233.4, h: 505.1 }
const LINE_END_X = 490 // where the arrows stop, just before the labels
const LABEL_LEFT = 499

const pctX = (v: number) => `${(v / FRAME.w) * 100}%`
const pctY = (v: number) => `${(v / FRAME.h) * 100}%`

// Builds an SVG path through a list of points, rounding every corner with
// radius r (in Figma px). Each corner becomes: straight line up to r before the
// corner, then a small curve (Q) that ends r after it.
type Point = { x: number; y: number }
function roundedPath(points: Point[], r = 4) {
  let d = `M${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1]
    const corner = points[i]
    const next = points[i + 1]
    const lenIn = Math.hypot(corner.x - prev.x, corner.y - prev.y)
    const lenOut = Math.hypot(next.x - corner.x, next.y - corner.y)
    // a very short segment can't fit a full 4px curve, so shrink it
    const radius = Math.min(r, lenIn / 2, lenOut / 2)
    const before = {
      x: corner.x - ((corner.x - prev.x) / lenIn) * radius,
      y: corner.y - ((corner.y - prev.y) / lenIn) * radius,
    }
    const after = {
      x: corner.x + ((next.x - corner.x) / lenOut) * radius,
      y: corner.y + ((next.y - corner.y) / lenOut) * radius,
    }
    d += ` L${before.x} ${before.y} Q${corner.x} ${corner.y} ${after.x} ${after.y}`
  }
  const last = points[points.length - 1]
  return d + ` L${last.x} ${last.y}`
}

// Dot position (in % of the screenshot) → Figma px in the frame.
const dotToFrame = (dot: AuditIssue["dot"]) => ({
  x: PHONE.left + (dot.x / 100) * PHONE.w,
  y: PHONE.top + (dot.y / 100) * PHONE.h,
})

// Same badge style as the V1/V2 labels on the images.
function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-md border border-white/20 bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm lg:top-4 lg:left-4">
      {children}
    </span>
  )
}

function Summary({ title, text, className = "" }: { title: ReactNode; text: string; className?: string }) {
  return (
    <div className={`flex flex-col gap-1 rounded-md border border-background/50 bg-background/60 p-3 ${className}`}>
      <p className="text-base font-medium text-foreground xl:text-lg">{title}</p>
      <p className="text-xs/4.5 text-muted-foreground">{text}</p>
    </div>
  )
}

// ---------- Desktop (lg and up): screenshot, arrows and labels ----------

function DesktopDiagram({ image, imageAlt, badge, summaryTitle, summaryText, issues }: Props) {
  return (
    <div
      className="relative hidden w-full rounded-lg bg-secondary lg:block"
      style={{ aspectRatio: `${FRAME.w} / ${FRAME.h}` }}
    >
      <Badge>{badge}</Badge>

      <img
        src={image}
        alt={imageAlt}
        className="absolute drop-shadow-[20px_24px_40px_rgba(7,29,28,0.35)]"
        style={{ left: pctX(PHONE.left), top: pctY(PHONE.top), width: pctX(PHONE.w) }}
      />

      {/* Connectors. The viewBox uses Figma px, so the paths below are written
          in the same numbers as the design. */}
      <svg
        viewBox={`0 0 ${FRAME.w} ${FRAME.h}`}
        fill="none"
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full text-muted-foreground"
      >
        {issues.map((issue) => {
          const start = dotToFrame(issue.dot)
          const endY = issue.labelTop + 9 // middle of the title line
          const points = issue.bend
            ? [start, { x: start.x, y: issue.bend.y }, issue.bend, { x: issue.bend.x, y: endY }, { x: LINE_END_X, y: endY }]
            : [start, { x: start.x, y: endY }, { x: LINE_END_X, y: endY }]
          const path = roundedPath(points)

          return (
            <g key={issue.title}>
              <path d={path} stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path
                d={`M${LINE_END_X - 6} ${endY - 5} L${LINE_END_X} ${endY} L${LINE_END_X - 6} ${endY + 5}`}
                stroke="currentColor"
                strokeWidth={1.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <circle cx={start.x} cy={start.y} r={3.5} fill="currentColor" stroke="white" strokeWidth={1.5} />
            </g>
          )
        })}
      </svg>

      {/* Summary box, positioned with the Figma numbers (x 458, y 57, width 428) */}
      <div className="absolute" style={{ left: pctX(458), top: pctY(57), width: pctX(428) }}>
        <Summary title={summaryTitle} text={summaryText} />
      </div>

      {issues.map((issue) => (
        <div
          key={issue.title}
          className="absolute flex gap-1.5"
          style={{ left: pctX(LABEL_LEFT), top: pctY(issue.labelTop), width: pctX(issue.labelWidth) }}
        >
          <CircleX className="mt-0.5 size-3.5 shrink-0 text-[#e6524c]" />
          <div className="flex flex-col gap-0.5">
            <p className="text-sm/[18px] font-medium text-foreground">{issue.title}</p>
            <p className="text-xs/4.5 text-muted-foreground">{issue.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// ---------- Mobile (below lg): tooltips on the screenshot ----------

function Tooltip({
  issue,
  open,
  onToggle,
}: {
  issue: AuditIssue
  open: boolean
  onToggle: () => void
}) {
  const { placement, align } = issue.mobile

  // The anchor is a 0×0 point on the dot. Inside it, a box the size of the
  // bubble is placed around that point. The caret is drawn on the edge of
  // that box, right where the dot is.
  const vertical = placement === "bottom" ? "top-2.5" : "bottom-2.5"
  const horizontal =
    align === "start" ? "-left-4" : align === "end" ? "-right-4" : "left-0 -translate-x-1/2"
  const caretY = placement === "bottom" ? "-top-1.5" : "-bottom-1.5"
  const caretX =
    align === "start"
      ? "left-4 -translate-x-1/2"
      : align === "end"
        ? "right-4 translate-x-1/2"
        : "left-1/2 -translate-x-1/2"

  return (
    <div
      className={`absolute ${open ? "z-20" : "z-10"}`}
      style={{ left: `${issue.dot.x}%`, top: `${issue.mobile.y ?? issue.dot.y}%` }}
    >
      {/* Bubble-sized box: holds the caret and the button. Shadows are plain
          box-shadows, not a drop-shadow filter: Safari kept leftover bits of
          filtered shadows on screen after a tooltip opened and closed. */}
      <div
        className={`absolute ${vertical} ${horizontal} w-max max-w-[min(15rem,70vw)]`}
      >
        {/* caret: a soft shadow all around (no offset, because the square is
            rotated and an offset would turn diagonal). The button is drawn on
            top of it, so only the part sticking out shows. */}
        <span
          aria-hidden
          className={`absolute size-3 rotate-45 bg-background shadow-[0_0_6px_rgba(16,24,40,0.25)] ${caretX} ${caretY}`}
        />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="relative block w-full rounded-md bg-background px-2.5 py-1.5 text-left shadow-[0_8px_19px_-4px_rgba(16,24,40,0.4)]"
      >
        {/* Icon | text column | chevron. The description sits inside the text
            column, so it lines up with the title (same as desktop). */}
        <span className="flex items-start gap-1.5">
          <CircleX className="mt-px size-3.5 shrink-0 text-[#e6524c]" />
          <span className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-foreground">{issue.title}</span>
            {open && <span className="text-xs/4.5 text-muted-foreground">{issue.description}</span>}
          </span>
          <ChevronDown
            className={`mt-0.5 size-3 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
          />
        </span>
      </button>
      </div>
    </div>
  )
}

function MobileDiagram({ image, imageAlt, badge, summaryTitle, summaryText, issues }: Props) {
  // Only one tooltip open at a time. null = all closed.
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  // Eye toggle: show or hide all the tooltips, so the screenshot can be seen clean.
  const [showTooltips, setShowTooltips] = useState(true)

  const toggleTooltips = () => {
    setShowTooltips(!showTooltips)
    setOpenIndex(null) // start with all closed when they come back
  }

  return (
    <div className="relative flex w-full flex-col gap-6 rounded-lg bg-secondary px-4 pt-14 pb-4 lg:hidden">
      <Badge>{badge}</Badge>

      {/* Same style as the badge, in the top-right corner */}
      <button
        type="button"
        onClick={toggleTooltips}
        aria-pressed={!showTooltips}
        aria-label={showTooltips ? "Hide annotations" : "Show annotations"}
        className="absolute top-3 right-3 z-30 flex size-7 items-center justify-center rounded-md border border-white/20 bg-black/60 text-white backdrop-blur-sm"
      >
        {showTooltips ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
      </button>

      <div className="relative mx-auto w-[72%] max-w-80">
        <img
          src={image}
          alt={imageAlt}
          className="w-full drop-shadow-[12px_16px_28px_rgba(7,29,28,0.3)]"
        />
        {showTooltips && issues.map((issue, i) => (
          <Tooltip
            key={issue.title}
            issue={issue}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {showTooltips ? "Tap a label to read more" : "Tap the eye to show the issues"}
      </p>

      <Summary title={summaryTitle} text={summaryText} />
    </div>
  )
}

function AuditAnnotations(props: Props) {
  return (
    <>
      <DesktopDiagram {...props} />
      <MobileDiagram {...props} />
    </>
  )
}

export default AuditAnnotations

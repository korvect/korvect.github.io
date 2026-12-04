import { useCallback, useState, type ReactNode, type SVGProps } from "react"
import { useReducedMotion } from "motion/react"
import * as m from "motion/react-m"
import { cn } from "cn"

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12", className)}>{children}</div>
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </m.div>
  )
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  body,
  stacked = false,
  className,
}: {
  stacked?: boolean
  id?: string
  index: string
  eyebrow: string
  title: string
  body?: string
  className?: string
}) {
  return (
    <Reveal className={cn("grid gap-6", !stacked && "lg:grid-cols-12 lg:items-end", className)}>
      <div className={stacked ? undefined : "lg:col-span-7"}>
        <p className="eyebrow flex items-center gap-3 text-muted-foreground">
          <span className="text-beacon-500 [.theme-surface_&]:text-beacon-600">{index}</span>
          <span className="h-px w-8 bg-current opacity-40" />
          {eyebrow}
        </p>
        <h2 id={id} className="font-display mt-5 text-4xl leading-[1.02] font-medium tracking-[-0.025em] sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </div>
      {body && (
        <p className={cn("max-w-md text-base leading-7 text-muted-foreground", !stacked && "lg:col-span-5 lg:justify-self-end")}>
          {body}
        </p>
      )}
    </Reveal>
  )
}

export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function useCopy(timeout = 1600) {
  const [copied, setCopied] = useState<string | null>(null)
  const copy = useCallback(
    async (value: string) => {
      try {
        await navigator.clipboard.writeText(value)
        setCopied(value)
        window.setTimeout(() => setCopied((current) => (current === value ? null : current)), timeout)
      } catch {
        setCopied(null)
      }
    },
    [timeout],
  )
  return { copied, copy }
}

/**
 * Deterministic bathymetric contours: closed, gently irregular rings around a
 * few "deeps", drawn like the depth lines of a nautical chart.
 */
export function contourPaths({
  width,
  height,
  centers,
  rings,
  seed = 1,
}: {
  width: number
  height: number
  centers: Array<[number, number, number]>
  rings: number
  seed?: number
}) {
  const paths: string[] = []
  const steps = 120
  centers.forEach(([cx, cy, scale], centerIndex) => {
    for (let ring = 1; ring <= rings; ring++) {
      const base = ring * 34 * scale
      let d = ""
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2
        const wobble =
          Math.sin(a * 3 + seed + centerIndex * 1.7 + ring * 0.35) * 0.09 +
          Math.sin(a * 5 - seed * 0.6 + ring * 0.21) * 0.05 +
          Math.cos(a * 2 + centerIndex + ring * 0.12) * 0.07
        const r = base * (1 + wobble)
        const x = cx * width + Math.cos(a) * r * 1.35
        const y = cy * height + Math.sin(a) * r
        d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`
      }
      paths.push(`${d}Z`)
    }
  })
  return paths
}

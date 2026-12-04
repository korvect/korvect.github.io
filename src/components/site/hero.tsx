import { useMemo, useRef } from "react"
import { useReducedMotion, useScroll, useTransform } from "motion/react"
import * as m from "motion/react-m"
import { ArrowDownToLine, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Container, GithubIcon, contourPaths } from "@/components/site/primitives"
import { useI18n } from "@/lib/i18n"
import {
  GITHUB_URL,
  OS_LABELS,
  RECOMMENDED_FORMATS,
  RELEASES_URL,
  archLabel,
  findAsset,
  versionOf,
} from "@/lib/releases"
import { useDownloadTarget } from "@/lib/target"

/** Port numbers placed like depth soundings on a chart. */
const SOUNDINGS: Array<[number, number, string]> = [
  [0.07, 0.3, "22"],
  [0.18, 0.62, "443"],
  [0.31, 0.2, "23"],
  [0.44, 0.78, "1080"],
  [0.58, 0.36, "60001"],
  [0.71, 0.66, "2222"],
  [0.86, 0.24, "8022"],
  [0.93, 0.56, "873"],
  [0.24, 0.9, "3389"],
  [0.64, 0.12, "5900"],
]

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const { t } = useI18n()
  const { releases, os, arch, detected } = useDownloadTarget()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const contourY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const tilt = useTransform(scrollYProgress, [0, 0.5], [14, 0])
  const lift = useTransform(scrollYProgress, [0, 0.5], [0.94, 1])

  const release = releases.nauterm
  const version = versionOf(release)
  const format = RECOMMENDED_FORMATS[os]
  const asset = format && findAsset(release, os, arch, format)

  const contours = useMemo(
    () =>
      contourPaths({
        width: 1600,
        height: 1000,
        centers: [
          [0.8, 0.22, 1.1],
          [0.12, 0.82, 0.9],
          [0.52, 1.05, 1.3],
        ],
        rings: 11,
        seed: 2.4,
      }),
    [],
  )

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        }

  return (
    <section id="top" ref={ref} className="grain relative isolate overflow-hidden bg-abyss-900">
      <m.svg
        aria-hidden="true"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 -z-10 h-full w-full text-chart-100"
        style={reduce ? undefined : { y: contourY }}
      >
        <defs>
          <radialGradient id="hero-depth" cx="80%" cy="22%" r="70%">
            <stop offset="0%" stopColor="#1a3753" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#06111d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1600" height="1000" fill="url(#hero-depth)" />
        {contours.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeOpacity={i % 11 === 10 ? 0.16 : 0.07}
            strokeWidth={i % 11 === 10 ? 1.2 : 0.8}
            strokeDasharray={i % 3 === 0 ? "2 6" : undefined}
          />
        ))}
        {SOUNDINGS.map(([x, y, label]) => (
          <text
            key={label}
            x={x * 1600}
            y={y * 1000}
            fill="currentColor"
            fillOpacity={0.22}
            fontSize={13}
            fontFamily="JetBrains Mono Variable, monospace"
            fontStyle="italic"
          >
            {label}
          </text>
        ))}
      </m.svg>

      {/* The beacon: a sonar ping over the deepest point. */}
      <div aria-hidden="true" className="pointer-events-none absolute top-[22%] left-[80%] -z-10 hidden md:block">
        {[0, 1.6, 3.2].map((delay) => (
          <span
            key={delay}
            className="absolute -top-[220px] -left-[220px] size-[440px] animate-ping-slow rounded-full border border-beacon-500/40"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
        <span className="absolute -top-1.5 -left-1.5 size-3 rounded-full bg-beacon-500 shadow-[0_0_24px_6px_rgba(244,169,60,.55)]" />
      </div>

      <Container className="relative pt-32 pb-10 sm:pt-40 lg:pt-44">
        <m.a
          {...enter(0)}
          href={release?.url ?? RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 rounded-full border border-border bg-abyss-800/60 py-1.5 pr-3 pl-1.5 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-beacon-500/50 hover:text-foreground"
        >
          <span className="rounded-full bg-beacon-500/15 px-2 py-0.5 font-mono text-[11px] text-beacon-400">
            v{version ?? "—"}
          </span>
          <span>{t.hero.release}</span>
          <span className="flex items-center gap-1 text-foreground">
            {t.hero.notes}
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </span>
        </m.a>

        <h1 className="mt-8">
          <m.span
            {...enter(0.08)}
            className="font-display block text-[clamp(4.5rem,15vw,13.5rem)] leading-[0.82] font-medium tracking-[-0.045em] text-chart-50"
          >
            Nauterm
          </m.span>
          <span className="sr-only"> — </span>
          <m.span
            {...enter(0.2)}
            className="font-display mt-6 block max-w-3xl text-[clamp(1.6rem,3.4vw,2.75rem)] leading-[1.1] font-light tracking-[-0.02em] text-chart-100/85 italic"
          >
            {t.hero.title}
          </m.span>
        </h1>

        <m.p {...enter(0.3)} className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          {t.hero.body}
        </m.p>

        <m.div {...enter(0.4)} className="mt-9 flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            className="h-12 gap-2 rounded-xl px-5 text-[15px] shadow-[0_10px_40px_-10px_rgba(244,169,60,.7)]"
            nativeButton={false}
            render={<a href={detected.mobile ? "#download" : (asset?.url ?? "#download")} />}
          >
            <ArrowDownToLine className="size-4" />
            {detected.mobile ? (
              t.nav.download
            ) : (
              <>
                {t.hero.download} {OS_LABELS[os]}
                <span className="font-mono text-xs opacity-60">{archLabel(os, arch)}</span>
              </>
            )}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 gap-2 rounded-xl px-5 text-[15px]"
            nativeButton={false}
            render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
          >
            <GithubIcon className="size-4" /> {t.hero.source}
          </Button>
        </m.div>

        <m.p {...enter(0.48)} className="mt-5 font-mono text-xs text-muted-foreground/80">
          {t.hero.meta}
        </m.p>

        <m.div
          initial={reduce ? false : { opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.45, ease }}
          className="mt-16 [perspective:1800px] sm:mt-20"
        >
          <m.figure
            style={reduce ? undefined : { rotateX: tilt, scale: lift }}
            className="relative -mx-[3%] origin-top"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-[12%] top-[8%] bottom-[6%] -z-10 rounded-[40%] bg-beacon-500/15 blur-3xl"
            />
            <img
              src="/screenshots/workspace.png"
              alt="Nauterm workspace with several live terminal sessions in split panes"
              width={1686}
              height={891}
              className="block h-auto w-full"
              fetchPriority="high"
            />
          </m.figure>
        </m.div>
      </Container>
    </section>
  )
}

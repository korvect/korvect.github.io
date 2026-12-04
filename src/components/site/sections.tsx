import { useState } from "react"
import { AnimatePresence, useReducedMotion } from "motion/react"
import * as m from "motion/react-m"
import {
  ArrowRight,
  Bot,
  Cable,
  FileKey2,
  FolderSync,
  Lock,
  Network,
  Radar,
  Repeat2,
  ScanEye,
  ShieldCheck,
  TerminalSquare,
  Video,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Container, Reveal, SectionHeading } from "@/components/site/primitives"
import { useI18n } from "@/lib/i18n"
import { versionOf, type ClientId } from "@/lib/releases"
import { useDownloadTarget } from "@/lib/target"

const SWATCHES = [
  { hex: "#06111D", className: "bg-abyss-900 text-chart-100" },
  { hex: "#EFE8D8", className: "bg-chart-100 text-ink ring-1 ring-inset ring-ink/15" },
  { hex: "#F4A93C", className: "bg-beacon-500 text-abyss-950" },
  { hex: "#6FC7B8", className: "bg-tide-400 text-abyss-950" },
]

export function NameSection() {
  const { t } = useI18n()
  return (
    <section aria-labelledby="name-title" className="theme-surface relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="grid-lines absolute inset-0 text-ink" />
      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-3 text-muted-foreground">
            <span className="text-beacon-600">00</span>
            <span className="h-px w-8 bg-current opacity-40" />
            {t.name.eyebrow}
          </p>
          <p aria-hidden="true" className="font-display mt-8 text-7xl leading-none font-medium tracking-[-0.04em] sm:text-8xl">
            <span className="relative">
              Nau
              <span className="absolute inset-x-0 -bottom-2 h-1.5 rounded-full bg-beacon-500" />
            </span>
            <span className="text-ink/35">·</span>
            <span className="italic">term</span>
          </p>
          <h2 id="name-title" className="font-display mt-10 text-3xl leading-tight font-medium tracking-[-0.02em] sm:text-4xl">
            {t.name.title}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">{t.name.body}</p>
        </Reveal>

        <div className="grid content-end gap-3 lg:col-span-5 lg:col-start-8">
          {t.name.swatches.map(([label, body], index) => (
            <Reveal key={label} delay={index * 0.08}>
              <div className={`flex items-end justify-between gap-6 rounded-xl px-5 py-5 sm:py-6 ${SWATCHES[index].className}`}>
                <div>
                  <p className="font-display text-2xl font-medium">{label}</p>
                  <p className="mt-1 text-sm opacity-70">{body}</p>
                </div>
                <p className="font-mono text-xs opacity-70">{SWATCHES[index].hex}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

const SCREENSHOTS: Record<string, { src: string; width: number; height: number }> = {
  workspace: { src: "/screenshots/workspace.png", width: 1686, height: 891 },
  terminal: { src: "/screenshots/terminal.png", width: 1302, height: 819 },
  sftp: { src: "/screenshots/sftp.png", width: 1208, height: 724 },
  hosts: { src: "/screenshots/hosts.png", width: 1208, height: 724 },
}

export function Product() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const [active, setActive] = useState("workspace")
  const tab = t.features.tabs.find((item) => item.id === active) ?? t.features.tabs[0]
  const shot = SCREENSHOTS[tab.id]

  return (
    <section id="features" aria-labelledby="features-title" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading id="features-title" index="01" eyebrow={t.features.eyebrow} title={t.features.title} body={t.features.body} />

        <Tabs value={active} onValueChange={(value) => setActive(String(value))} className="mt-14 gap-8">
          <TabsList variant="line" className="h-auto w-full justify-start gap-0 overflow-x-auto border-b border-border p-0">
            {t.features.tabs.map((item, index) => (
              <TabsTrigger
                key={item.id}
                value={item.id}
                className="h-12 flex-none gap-2 rounded-none px-4 text-sm after:bg-beacon-500 sm:px-6"
              >
                <span className="font-mono text-[11px] text-muted-foreground">0{index + 1}</span>
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <AnimatePresence mode="wait">
                <m.div
                  key={tab.id}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: 12 }}
                  transition={{ duration: 0.35 }}
                  className="lg:sticky lg:top-28"
                >
                  <h3 className="font-display text-3xl font-medium tracking-[-0.02em]">{tab.title}</h3>
                  <p className="mt-4 text-base leading-7 text-muted-foreground">{tab.body}</p>
                </m.div>
              </AnimatePresence>
            </div>
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <m.figure
                  key={tab.id}
                  initial={reduce ? false : { opacity: 0, y: 16, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="-mx-[3%] -my-[3%]"
                >
                  <img
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={`Nauterm — ${tab.title}`}
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </m.figure>
              </AnimatePresence>
            </div>
          </div>
        </Tabs>
      </Container>
    </section>
  )
}

const CAPABILITY_ICONS = [TerminalSquare, Network, FolderSync, Repeat2, Cable, Bot]

const PROVIDERS = [
  "GitHub",
  "GitHub Gist",
  "Amazon S3",
  "Cloudflare R2",
  "Backblaze B2",
  "Wasabi",
  "DigitalOcean Spaces",
  "MinIO",
  "WebDAV",
  "Azure Blob Storage",
  "Google Cloud Storage",
  "Google Drive",
  "OneDrive",
  "Dropbox",
]

export function Capabilities() {
  const { t } = useI18n()
  return (
    <section aria-labelledby="capabilities-title" className="relative border-t border-border py-24 sm:py-32">
      <Container>
        <SectionHeading id="capabilities-title" index="02" eyebrow={t.capabilities.eyebrow} title={t.capabilities.title} />
        <div className="mt-14 grid gap-px overflow-hidden border-y border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {t.capabilities.items.map((item, index) => {
            const Icon = CAPABILITY_ICONS[index]
            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.06}
                className="group relative bg-background py-9 sm:px-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-muted-foreground">0{index + 1}</span>
                  <Icon className="size-5 text-chart-100/40 transition-colors duration-300 group-hover:text-beacon-400" />
                </div>
                <h3 className="font-display mt-8 text-2xl font-medium">{item.title}</h3>
                <p className="mt-3 max-w-sm text-[15px] leading-7 text-muted-foreground">{item.body}</p>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-16">
          <p className="eyebrow text-muted-foreground">{t.capabilities.providersTitle}</p>
          <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max animate-drift gap-3 hover:[animation-play-state:paused]">
              {[...PROVIDERS, ...PROVIDERS].map((name, index) => (
                <span
                  key={`${name}-${index}`}
                  aria-hidden={index >= PROVIDERS.length}
                  className="rounded-full border border-border px-4 py-2 font-mono text-xs whitespace-nowrap text-chart-100/70"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export function Clients() {
  const { t } = useI18n()
  const { releases, setClient } = useDownloadTarget()
  const clients: Array<{ id: ClientId; copy: typeof t.clients.nauterm }> = [
    { id: "nauterm", copy: t.clients.nauterm },
    { id: "nauterm-rs", copy: t.clients.rs },
  ]

  return (
    <section id="clients" aria-labelledby="clients-title" className="theme-surface relative py-24 sm:py-32">
      <Container>
        <SectionHeading id="clients-title" index="03" eyebrow={t.clients.eyebrow} title={t.clients.title} body={t.clients.body} />

        <div className="relative mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {clients.map(({ id, copy }, index) => {
            const version = versionOf(releases[id])
            return (
              <Reveal key={id} delay={index * 0.08} className="flex flex-col bg-chart-50 p-7 sm:p-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-4xl font-medium tracking-[-0.02em]">{copy.name}</h3>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">{copy.tag}</p>
                  </div>
                  {version && (
                    <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                      v{version}
                    </span>
                  )}
                </div>
                <p className="mt-6 max-w-sm text-base leading-7">{copy.pitch}</p>
                <dl className="mt-8 grid flex-1 content-start gap-0 text-sm">
                  {(
                    [
                      [t.clients.rows.ui, copy.ui],
                      [t.clients.rows.core, copy.core],
                      [t.clients.rows.data, copy.data],
                      [t.clients.rows.release, `${copy.name} X.Y.Z`],
                    ] as const
                  ).map(([term, detail]) => (
                    <div key={term} className="grid grid-cols-[8rem_1fr] gap-4 border-t border-border py-3.5">
                      <dt className="text-muted-foreground">{term}</dt>
                      <dd>{detail}</dd>
                    </div>
                  ))}
                </dl>
                <Button
                  variant="outline"
                  size="lg"
                  className="mt-8 h-11 w-fit gap-2 rounded-xl px-4"
                  nativeButton={false}
                  render={<a href="#download" onClick={() => setClient(id)} />}
                >
                  {t.clients.get} {copy.name}
                  <ArrowRight className="size-4" />
                </Button>
              </Reveal>
            )
          })}
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 hidden size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-beacon-500 text-abyss-950 shadow-lg md:flex"
          >
            <Radar className="size-5" />
          </span>
        </div>
        <Reveal>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <FolderSync className="size-4 shrink-0 text-beacon-600" />
            {t.clients.sharing}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}

const SECURITY_ICONS = [FileKey2, Lock, Video, ScanEye]

export function Security() {
  const { t } = useI18n()
  return (
    <section id="security" aria-labelledby="security-title" className="relative overflow-hidden bg-abyss-950 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-40 size-[640px] rounded-full border border-tide-400/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-16 size-[400px] rounded-full border border-tide-400/15" />
      <div aria-hidden="true" className="pointer-events-none absolute right-10 bottom-10 size-[160px] rounded-full border border-tide-400/25" />
      <Container className="relative grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-muted-foreground">
            <span className="text-beacon-500">04</span>
            <span className="h-px w-8 bg-current opacity-40" />
            {t.security.eyebrow}
          </p>
          <ShieldCheck className="mt-10 size-10 text-tide-400" strokeWidth={1.25} />
          <h2 id="security-title" className="font-display mt-6 text-4xl leading-[1.02] font-medium tracking-[-0.025em] sm:text-5xl lg:text-6xl">
            {t.security.title}
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">{t.security.body}</p>
        </Reveal>
        <div className="grid gap-px self-end overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:col-span-7">
          {t.security.items.map((item, index) => {
            const Icon = SECURITY_ICONS[index]
            return (
              <Reveal key={item.title} delay={index * 0.06} className="bg-abyss-900 p-7">
                <Icon className="size-5 text-tide-400" />
                <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

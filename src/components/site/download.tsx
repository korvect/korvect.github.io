import { AnimatePresence, useReducedMotion } from "motion/react"
import * as m from "motion/react-m"
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  FileCheck2,
  Info,
  TerminalSquare,
} from "lucide-react"
import { cn } from "cn"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Container, Reveal, SectionHeading, useCopy } from "@/components/site/primitives"
import { useI18n } from "@/lib/i18n"
import {
  ARCHITECTURES,
  CLIENTS,
  FORMATS,
  FORMAT_LABELS,
  HOMEBREW_COMMANDS,
  OPERATING_SYSTEMS,
  OS_LABELS,
  RECOMMENDED_FORMATS,
  RELEASES_URL,
  archLabel,
  findAsset,
  formatBytes,
  shortDigest,
  versionOf,
  type ArchId,
  type ClientId,
  type OsId,
} from "@/lib/releases"
import { useDownloadTarget } from "@/lib/target"

const CLIENT_NAMES: Record<ClientId, string> = { nauterm: "Nauterm", "nauterm-rs": "Nauterm RS" }

const toggleItem =
  "h-auto flex-1 justify-start rounded-xl border border-border bg-chart-50 px-4 py-3 text-left hover:bg-chart-200/60 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-chart-50"

function verifyCommand(os: OsId, file: string) {
  if (os === "windows") return `Get-FileHash .\\${file} -Algorithm SHA256`
  if (os === "linux") return "sha256sum -c SHA256SUMS.txt --ignore-missing"
  return "shasum -a 256 -c SHA256SUMS.txt --ignore-missing"
}

function CopyButton({ value, label, copiedLabel }: { value: string; label: string; copiedLabel: string }) {
  const { copied, copy } = useCopy()
  const done = copied === value
  return (
    <button
      type="button"
      onClick={() => copy(value)}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] text-current/70 transition-colors hover:bg-current/10 hover:text-current"
      aria-label={label}
    >
      {done ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      <span aria-live="polite">{done ? copiedLabel : label}</span>
    </button>
  )
}

export function Download() {
  const { t, lang } = useI18n()
  const reduce = useReducedMotion()
  const { releases, client, os, arch, detected, setClient, setOs, setArch } = useDownloadTarget()
  const release = releases[client]
  const homebrewCommand = HOMEBREW_COMMANDS[client]
  const recommendedFormat = RECOMMENDED_FORMATS[os]
  const recommended = recommendedFormat && findAsset(release, os, arch, recommendedFormat)
  const otherFormats = FORMATS[os]
    .filter((format) => format !== recommendedFormat)
    .map((format) => ({ format, asset: findAsset(release, os, arch, format) }))
  const noDownloads = !recommended && !otherFormats.some(({ asset }) => asset)
  const published = release
    ? new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en", { dateStyle: "long" }).format(
        new Date(release.publishedAt),
      )
    : null
  const sample = recommended?.name ?? "Nauterm.dmg"

  return (
    <section id="download" aria-labelledby="download-title" className="theme-surface relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="grid-lines absolute inset-0 text-ink [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <Container className="relative">
        <SectionHeading id="download-title" index="05" eyebrow={t.download.eyebrow} title={t.download.title} body={t.download.body} />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="grid gap-7">
              <fieldset>
                <legend className="eyebrow mb-3 text-muted-foreground">{t.download.client}</legend>
                <ToggleGroup
                  value={[client]}
                  onValueChange={(value) => value[0] && setClient(value[0] as ClientId)}
                  className="w-full gap-2"
                  spacing={2}
                >
                  {CLIENTS.map((id) => (
                    <ToggleGroupItem key={id} value={id} className={toggleItem}>
                      <span className="flex w-full items-baseline justify-between gap-3">
                        <span className="font-display text-xl font-medium">{CLIENT_NAMES[id]}</span>
                        <span className="font-mono text-[11px] opacity-60">
                          {versionOf(releases[id]) ? `v${versionOf(releases[id])}` : "—"}
                        </span>
                      </span>
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </fieldset>

              <div className="grid gap-7 sm:grid-cols-[1.4fr_1fr]">
                <fieldset>
                  <legend className="eyebrow mb-3 text-muted-foreground">{t.download.os}</legend>
                  <ToggleGroup
                    value={[os]}
                    onValueChange={(value) => value[0] && setOs(value[0] as OsId)}
                    className="w-full gap-2"
                    spacing={2}
                  >
                    {OPERATING_SYSTEMS.map((id) => (
                      <ToggleGroupItem key={id} value={id} className={cn(toggleItem, "justify-center text-sm")}>
                        {OS_LABELS[id]}
                        {detected.os === id && (
                          <span className="size-1.5 rounded-full bg-beacon-500" aria-label={t.download.detected} />
                        )}
                      </ToggleGroupItem>
                    ))}
                  </ToggleGroup>
                </fieldset>
                <fieldset>
                  <legend className="eyebrow mb-3 text-muted-foreground">{t.download.arch}</legend>
                  <ToggleGroup
                    value={[arch]}
                    onValueChange={(value) => value[0] && setArch(value[0] as ArchId)}
                    className="w-full gap-2"
                    spacing={2}
                  >
                    {ARCHITECTURES.map((id) => (
                      <ToggleGroupItem key={id} value={id} className={cn(toggleItem, "justify-center text-sm")}>
                        {archLabel(os, id)}
                        {detected.os === os && detected.arch === id && (
                          <span className="size-1.5 rounded-full bg-beacon-500" aria-label={t.download.detected} />
                        )}
                      </ToggleGroupItem>
                    ))}
                  </ToggleGroup>
                </fieldset>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={`${client}-${os}-${arch}`}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-3"
                >
                  {recommended && (
                    <div className="overflow-hidden rounded-2xl bg-abyss-900 text-chart-100 shadow-[0_30px_60px_-30px_rgba(6,17,29,.8)]">
                      <a
                        href={recommended.url}
                        className="group flex items-center gap-5 p-5 transition-colors hover:bg-abyss-800 sm:p-6"
                      >
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-beacon-500 text-abyss-950 transition-transform group-hover:translate-y-0.5">
                          <ArrowDownToLine className="size-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="text-lg font-semibold">
                              {CLIENT_NAMES[client]} · {OS_LABELS[os]} {archLabel(os, arch)}
                            </span>
                            <span className="rounded-full bg-beacon-500/15 px-2 py-0.5 font-mono text-[10px] tracking-wider text-beacon-400 uppercase">
                              {t.download.recommended}
                            </span>
                          </span>
                          <span className="mt-1 block truncate font-mono text-xs text-chart-100/60">
                            {recommended.name} · {formatBytes(recommended.size)}
                          </span>
                        </span>
                      </a>
                      {recommended.digest && (
                        <div className="flex items-center justify-between gap-3 border-t border-chart-100/10 px-5 py-2.5 sm:px-6">
                          <span className="truncate font-mono text-[11px] text-chart-100/60">
                            {t.download.checksum} {shortDigest(recommended.digest)}
                          </span>
                          <CopyButton
                            value={recommended.digest.replace(/^sha256:/, "")}
                            label={t.download.copy}
                            copiedLabel={t.download.copied}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {noDownloads && (
                    <p className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                      {t.download.unavailable}{" "}
                      <a className="underline underline-offset-4" href={RELEASES_URL}>
                        {t.download.all}
                      </a>
                    </p>
                  )}

                  {otherFormats.length > 0 && (
                    <div className="rounded-2xl border border-border bg-chart-50">
                      <p className="eyebrow border-b border-border px-5 py-3 text-muted-foreground">
                        {recommended ? t.download.other : t.download.availableFormats}
                      </p>
                      <ul>
                        {otherFormats.map(({ format, asset }) => (
                          <li key={format} className="border-b border-border last:border-0">
                            {asset ? (
                              <a
                                href={asset.url}
                                className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-chart-200/50"
                              >
                                <span className="w-24 shrink-0 font-semibold">{FORMAT_LABELS[format]}</span>
                                <span className="flex-1 text-sm text-muted-foreground">{t.download.formats[format]}</span>
                                <span className="hidden font-mono text-xs text-muted-foreground sm:block">
                                  {formatBytes(asset.size)}
                                </span>
                                <ArrowDownToLine className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                              </a>
                            ) : (
                              <span className="flex items-center gap-4 px-5 py-3.5 text-sm text-muted-foreground">
                                <span className="w-24 shrink-0 font-semibold">{FORMAT_LABELS[format]}</span>
                                {t.download.unavailable}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Info className="mt-0.5 size-4 shrink-0" />
                    <span>
                      {recommendedFormat && `${FORMAT_LABELS[recommendedFormat]} · ${t.download.formats[recommendedFormat]} · `}
                      {t.download.tips[os]}
                    </span>
                  </p>
                </m.div>
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid content-start gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-chart-50 p-6">
              <p className="eyebrow text-muted-foreground">{CLIENT_NAMES[client]}</p>
              <p className="font-display mt-3 text-4xl font-medium">v{versionOf(release) ?? "—"}</p>
              {published && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.download.published} {published}
                </p>
              )}
              <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border text-sm">
                {(
                  [
                    [t.download.notes, release?.url ?? RELEASES_URL],
                    [t.download.sums, release?.checksumsUrl ?? RELEASES_URL],
                    [t.download.all, RELEASES_URL],
                  ] as const
                ).map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between bg-chart-50 px-4 py-3 transition-colors hover:bg-chart-200/50"
                  >
                    {label}
                    <ArrowUpRight className="size-4 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>

            {os === "macos" && (
              <div className="rounded-2xl bg-abyss-900 p-5 text-chart-100">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    <TerminalSquare className="size-4 text-beacon-400" /> {t.download.homebrew}
                  </p>
                  <CopyButton value={homebrewCommand} label={t.download.copy} copiedLabel={t.download.copied} />
                </div>
                <pre className="mt-3 overflow-x-auto font-mono text-[13px] text-chart-50">
                  <span className="text-tide-400 select-none">$ </span>
                  {homebrewCommand}
                </pre>
                <p className="mt-3 text-xs text-chart-100/60">
                  {t.download.homebrewNote.replace("{command}", `brew upgrade --cask ${client}`)}
                </p>
              </div>
            )}

            <div className="rounded-2xl bg-abyss-900 p-5 text-chart-100">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <FileCheck2 className="size-4 text-tide-400" /> {t.download.verify}
                </p>
                <CopyButton value={verifyCommand(os, sample)} label={t.download.copy} copiedLabel={t.download.copied} />
              </div>
              <pre className="mt-3 overflow-x-auto font-mono text-[13px] text-chart-50">
                <span className="text-tide-400 select-none">{os === "windows" ? "PS> " : "$ "}</span>
                {verifyCommand(os, sample)}
              </pre>
              <p className="mt-3 text-xs text-chart-100/60">{t.download.verifyNote}</p>
            </div>

            <p className="px-1 text-xs text-muted-foreground">{t.download.unsupported}</p>
          </Reveal>
        </div>

        <AllFiles />
      </Container>
    </section>
  )
}

function AllFiles() {
  const { t } = useI18n()
  const { releases, client } = useDownloadTarget()
  const release = releases[client]
  if (!release) return null

  return (
    <Reveal className="mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-medium">
          {CLIENT_NAMES[client]} {versionOf(release)}
        </h3>
        <p className="font-mono text-xs text-muted-foreground">
          {t.download.files.replace("{count}", String(release.assets.length))} · {release.tag}
        </p>
      </div>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-chart-50">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th scope="col" className="eyebrow px-5 py-3 font-medium text-muted-foreground">
                {t.download.os}
              </th>
              <th scope="col" className="eyebrow px-5 py-3 font-medium text-muted-foreground">
                {t.download.arch}
              </th>
              <th scope="col" className="eyebrow px-5 py-3 font-medium text-muted-foreground">
                {t.download.eyebrow}
              </th>
            </tr>
          </thead>
          <tbody>
            {OPERATING_SYSTEMS.flatMap((os) =>
              ARCHITECTURES.map((arch) => (
                <tr key={`${os}-${arch}`} className="border-b border-border last:border-0">
                  <th scope="row" className="px-5 py-3 text-left font-semibold">
                    {OS_LABELS[os]}
                  </th>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">
                    {archLabel(os, arch)} · {arch}
                  </td>
                  <td className="px-5 py-2">
                    <div className="flex flex-wrap gap-2">
                      {FORMATS[os].map((format) => {
                        const asset = findAsset(release, os, arch, format)
                        return asset ? (
                          <a
                            key={format}
                            href={asset.url}
                            title={asset.name}
                            className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 transition-colors hover:border-ink hover:bg-ink hover:text-chart-50"
                          >
                            <ArrowDownToLine className="size-3.5" />
                            {FORMAT_LABELS[format]}
                            <span className="font-mono text-[10px] opacity-60">{formatBytes(asset.size)}</span>
                          </a>
                        ) : null
                      })}
                    </div>
                  </td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </Reveal>
  )
}

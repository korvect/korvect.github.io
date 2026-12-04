import { useEffect, useState } from "react"

import snapshot from "@/data/releases.json"

export const REPOSITORY = "korvect/nauterm"
export const GITHUB_URL = `https://github.com/${REPOSITORY}`
export const RELEASES_URL = `${GITHUB_URL}/releases`

export type ClientId = "nauterm" | "nauterm-rs"
export type OsId = "macos" | "windows" | "linux"
export type ArchId = "arm64" | "x86_64"
export type FormatId = "dmg" | "app-zip" | "setup" | "zip" | "appimage" | "deb" | "rpm"

export type ReleaseAsset = {
  name: string
  url: string
  size: number
  digest: string | null
}

export type ClientRelease = {
  tag: string
  name: string | null
  publishedAt: string
  url: string
  checksumsUrl: string | null
  assets: ReleaseAsset[]
}

export type Releases = Record<ClientId, ClientRelease | null>

export const CLIENTS: ClientId[] = ["nauterm", "nauterm-rs"]
export const OPERATING_SYSTEMS: OsId[] = ["macos", "windows", "linux"]
export const ARCHITECTURES: ArchId[] = ["arm64", "x86_64"]

export const HOMEBREW_COMMANDS: Record<ClientId, string> = {
  nauterm: "brew install --cask korvect/nauterm/nauterm",
  "nauterm-rs": "brew install --cask korvect/nauterm-rs/nauterm-rs",
}

export const FORMATS: Record<OsId, FormatId[]> = {
  macos: ["dmg", "app-zip"],
  windows: ["setup", "zip"],
  linux: ["appimage", "deb", "rpm"],
}

export const RECOMMENDED_FORMATS: Partial<Record<OsId, FormatId>> = {
  macos: "dmg",
  windows: "setup",
}

export const OS_LABELS: Record<OsId, string> = {
  macos: "macOS",
  windows: "Windows",
  linux: "Linux",
}

export function archLabel(os: OsId, arch: ArchId) {
  if (os === "macos") return arch === "arm64" ? "Apple silicon" : "Intel"
  return arch === "arm64" ? "ARM64" : "x64"
}

export const FORMAT_LABELS: Record<FormatId, string> = {
  dmg: "DMG",
  "app-zip": "App ZIP",
  setup: "Installer",
  zip: "Portable ZIP",
  appimage: "AppImage",
  deb: "DEB",
  rpm: "RPM",
}

const isRs = (name: string) => /^nauterm[-_]rs[-_]/i.test(name)

function formatOf(name: string): FormatId | null {
  if (/\.dmg$/i.test(name)) return "dmg"
  if (/\.app\.zip$/i.test(name)) return "app-zip"
  if (/-setup\.exe$/i.test(name)) return "setup"
  if (/\.AppImage\.tar\.gz$/i.test(name)) return "appimage"
  if (/\.deb$/i.test(name)) return "deb"
  if (/\.rpm$/i.test(name)) return "rpm"
  if (/\.zip$/i.test(name)) return "zip"
  return null
}

function osOf(name: string): OsId | null {
  if (/macos/i.test(name)) return "macos"
  if (/windows/i.test(name)) return "windows"
  if (/linux/i.test(name)) return "linux"
  return null
}

function archOf(name: string): ArchId | null {
  if (/(arm64|aarch64)/i.test(name)) return "arm64"
  if (/(x86_64|amd64|x64)/i.test(name)) return "x86_64"
  return null
}

export function findAsset(
  release: ClientRelease | null,
  os: OsId,
  arch: ArchId,
  format: FormatId,
) {
  return release?.assets.find(
    (asset) =>
      osOf(asset.name) === os &&
      archOf(asset.name) === arch &&
      formatOf(asset.name) === format,
  )
}

export function versionOf(release: ClientRelease | null) {
  return release?.tag.replace(/^(rs-)?v/, "") ?? null
}

export function formatBytes(bytes: number) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

export function shortDigest(digest: string | null) {
  const hex = digest?.replace(/^sha256:/, "")
  return hex ? `${hex.slice(0, 10)}…${hex.slice(-6)}` : null
}

type ApiRelease = {
  tag_name: string
  name: string | null
  draft: boolean
  prerelease: boolean
  published_at: string
  html_url: string
  assets: Array<{
    name: string
    browser_download_url: string
    size: number
    digest?: string | null
  }>
}

const INSTALLABLE = /\.(dmg|app\.zip|exe|zip|AppImage\.tar\.gz|deb|rpm)$/i

function pickClient(releases: ApiRelease[], client: ClientId): ClientRelease | null {
  for (const release of releases) {
    if (release.draft || release.prerelease) continue
    const assets = release.assets.filter(
      (asset) =>
        INSTALLABLE.test(asset.name) &&
        (isRs(asset.name) ? "nauterm-rs" : "nauterm") === client,
    )
    if (assets.length === 0) continue
    return {
      tag: release.tag_name,
      name: release.name,
      publishedAt: release.published_at,
      url: release.html_url,
      checksumsUrl:
        release.assets.find((asset) => asset.name === "SHA256SUMS.txt")
          ?.browser_download_url ?? null,
      assets: assets.map((asset) => ({
        name: asset.name,
        url: asset.browser_download_url,
        size: asset.size,
        digest: asset.digest ?? null,
      })),
    }
  }
  return null
}

const SNAPSHOT = snapshot.clients as Releases
const CACHE_KEY = "nauterm.releases.v1"
const CACHE_TTL = 30 * 60 * 1000

function newer(a: ClientRelease | null, b: ClientRelease | null) {
  if (!a) return b
  if (!b) return a
  return Date.parse(a.publishedAt) >= Date.parse(b.publishedAt) ? a : b
}

function merge(next: Releases): Releases {
  return {
    nauterm: newer(next.nauterm, SNAPSHOT.nauterm),
    "nauterm-rs": newer(next["nauterm-rs"], SNAPSHOT["nauterm-rs"]),
  }
}

function readCache(): Releases | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const cached = JSON.parse(raw) as { at: number; releases: Releases }
    return Date.now() - cached.at < CACHE_TTL ? cached.releases : null
  } catch {
    return null
  }
}

/**
 * Returns the bundled release snapshot immediately, then refreshes it from
 * the GitHub API. Network or rate-limit failures keep the snapshot.
 */
export function useReleases() {
  const [releases, setReleases] = useState<Releases>(() => readCache() ?? SNAPSHOT)

  useEffect(() => {
    if (readCache()) return
    const controller = new AbortController()
    fetch(`https://api.github.com/repos/${REPOSITORY}/releases?per_page=20`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
        return response.json() as Promise<ApiRelease[]>
      })
      .then((data) => {
        const next = merge({
          nauterm: pickClient(data, "nauterm"),
          "nauterm-rs": pickClient(data, "nauterm-rs"),
        })
        setReleases(next)
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), releases: next }))
        } catch {
          // Storage may be unavailable in private browsing.
        }
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return
        console.info("Using bundled Nauterm release snapshot.", error)
      })
    return () => controller.abort()
  }, [])

  return releases
}

type UADataNavigator = Navigator & {
  userAgentData?: {
    mobile?: boolean
    platform?: string
    getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string }>
  }
}

/** Phones and tablets cannot run Nauterm, so they get the full download picker. */
export function isMobileDevice() {
  const nav = navigator as UADataNavigator
  if (nav.userAgentData?.mobile) return true
  if (/android|iphone|ipad|ipod/i.test(navigator.userAgent)) return true
  return /macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1
}

export function detectOs(): OsId {
  const nav = navigator as UADataNavigator
  const platform = `${nav.userAgentData?.platform ?? ""} ${navigator.userAgent}`.toLowerCase()
  if (platform.includes("win")) return "windows"
  if (platform.includes("linux") && !platform.includes("android")) return "linux"
  return "macos"
}

export function defaultArch(os: OsId): ArchId {
  if (os === "macos") return "arm64"
  return /aarch64|arm64/i.test(navigator.userAgent) ? "arm64" : "x86_64"
}

/** Chromium exposes the CPU architecture through client hints. */
export async function detectArch(os: OsId): Promise<ArchId> {
  const nav = navigator as UADataNavigator
  try {
    const hints = await nav.userAgentData?.getHighEntropyValues?.(["architecture"])
    if (hints?.architecture === "arm") return "arm64"
    if (hints?.architecture === "x86") return "x86_64"
  } catch {
    // Fall through to the user agent heuristic.
  }
  return defaultArch(os)
}

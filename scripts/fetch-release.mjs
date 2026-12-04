#!/usr/bin/env node
// Writes src/data/releases.json: the newest stable release of each Nauterm
// client with its installable assets. The site ships this snapshot so the
// download section works even when the GitHub API is rate limited in the
// browser. If the API cannot be reached, the existing snapshot is kept.

import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const REPOSITORY = "korvect/nauterm"
const OUTPUT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../src/data/releases.json",
)

const INSTALLABLE = /\.(dmg|app\.zip|exe|zip|AppImage\.tar\.gz|deb|rpm)$/i
const isRs = (name) => /^nauterm[-_]rs[-_]/i.test(name)
const clientOf = (name) => (isRs(name) ? "nauterm-rs" : "nauterm")

async function fetchReleases() {
  const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN
  const response = await fetch(
    `https://api.github.com/repos/${REPOSITORY}/releases?per_page=30`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(15_000),
    },
  )
  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status} ${response.statusText}`)
  }
  return response.json()
}

function pickClient(releases, client) {
  for (const release of releases) {
    if (release.draft || release.prerelease) continue
    const assets = release.assets.filter(
      (asset) => INSTALLABLE.test(asset.name) && clientOf(asset.name) === client,
    )
    if (assets.length === 0) continue
    const checksums = release.assets.find((asset) => asset.name === "SHA256SUMS.txt")
    return {
      tag: release.tag_name,
      name: release.name,
      publishedAt: release.published_at,
      url: release.html_url,
      checksumsUrl: checksums?.browser_download_url ?? null,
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

async function main() {
  let releases
  try {
    releases = await fetchReleases()
  } catch (error) {
    const existing = await readFile(OUTPUT, "utf8").catch(() => null)
    if (existing) {
      console.warn(`release:sync: keeping existing snapshot (${error.message})`)
      return
    }
    throw error
  }

  const snapshot = {
    repository: REPOSITORY,
    generatedAt: new Date().toISOString(),
    clients: {
      nauterm: pickClient(releases, "nauterm"),
      "nauterm-rs": pickClient(releases, "nauterm-rs"),
    },
  }

  await mkdir(path.dirname(OUTPUT), { recursive: true })
  await writeFile(OUTPUT, `${JSON.stringify(snapshot, null, 2)}\n`)
  for (const [client, release] of Object.entries(snapshot.clients)) {
    console.log(
      `release:sync: ${client} → ${release ? `${release.tag} (${release.assets.length} assets)` : "none"}`,
    )
  }
}

main().catch((error) => {
  console.error(`release:sync: ${error.message}`)
  process.exitCode = 1
})

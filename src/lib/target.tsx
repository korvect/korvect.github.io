import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"

import {
  defaultArch,
  detectArch,
  detectOs,
  isMobileDevice,
  useReleases,
  type ArchId,
  type ClientId,
  type OsId,
  type Releases,
} from "@/lib/releases"

type DownloadTarget = {
  releases: Releases
  client: ClientId
  os: OsId
  arch: ArchId
  detected: { os: OsId; arch: ArchId; mobile: boolean }
  setClient: (client: ClientId) => void
  setOs: (os: OsId) => void
  setArch: (arch: ArchId) => void
}

const TargetContext = createContext<DownloadTarget | null>(null)

export function DownloadTargetProvider({ children }: { children: ReactNode }) {
  const releases = useReleases()
  const [detected, setDetected] = useState(() => {
    const os = detectOs()
    return { os, arch: defaultArch(os), mobile: isMobileDevice() }
  })
  const [client, setClient] = useState<ClientId>("nauterm")
  const [os, setOsState] = useState<OsId>(detected.os)
  const [arch, setArch] = useState<ArchId>(detected.arch)
  const touched = useRef(false)
  const initial = useRef(detected)

  useEffect(() => {
    let cancelled = false
    const { os: initialOs, arch: initialArch } = initial.current
    detectArch(initialOs).then((next) => {
      if (cancelled || next === initialArch) return
      setDetected((current) => ({ ...current, arch: next }))
      if (!touched.current) setArch(next)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo<DownloadTarget>(
    () => ({
      releases,
      client,
      os,
      arch,
      detected,
      setClient,
      setOs: (next) => {
        touched.current = true
        setOsState(next)
        if (next === detected.os) setArch(detected.arch)
        else if (next === "macos") setArch("arm64")
        else setArch("x86_64")
      },
      setArch: (next) => {
        touched.current = true
        setArch(next)
      },
    }),
    [releases, client, os, arch, detected],
  )

  return <TargetContext.Provider value={value}>{children}</TargetContext.Provider>
}

export function useDownloadTarget() {
  const context = useContext(TargetContext)
  if (!context) throw new Error("useDownloadTarget must be used inside DownloadTargetProvider")
  return context
}

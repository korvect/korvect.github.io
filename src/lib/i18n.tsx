import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type Lang = "en" | "zh"

const en = {
  meta: {
    title: "Nauterm — Terminal, SSH & SFTP client for macOS, Windows and Linux",
    description:
      "Nauterm is a source-available desktop terminal, SSH, Mosh and SFTP client with port forwarding, snippets and end-to-end encrypted sync. Available as Nauterm and Nauterm RS.",
  },
  nav: {
    features: "Features",
    clients: "Clients",
    security: "Security",
    download: "Download",
    faq: "FAQ",
    github: "GitHub",
    menu: "Menu",
    language: "中文",
    languageLabel: "Switch language",
  },
  hero: {
    release: "Latest release",
    notes: "What's new",
    title: "Chart a course to every server.",
    body: "A desktop terminal, SSH and SFTP client with an encrypted, local-first core. Your hosts, keys and sessions stay under your command.",
    download: "Download for",
    source: "View source",
    meta: "Free to use · Source available · macOS, Windows, Linux",
    scroll: "Scroll",
  },
  name: {
    eyebrow: "The name",
    title: "Naus, the ship. Terminal, the harbor.",
    body: "Nauterm joins the Greek naus — ship — with the terminal, the place every voyage ends. The palette follows the same chart: deep water, chart paper, a beacon to steer by and the tide line of a live prompt.",
    swatches: [
      ["Abyss", "Deep water under every session"],
      ["Chart", "The paper your routes are drawn on"],
      ["Beacon", "The one light you steer by"],
      ["Tide", "A live prompt on the shoreline"],
    ],
  },
  features: {
    eyebrow: "Product",
    title: "One workspace for the whole voyage.",
    body: "Shells, remote sessions, files and tunnels stay attached to the host you are working on.",
    tabs: [
      {
        id: "workspace",
        label: "Workspace",
        title: "Every session in view",
        body: "Tabs, split panes and workspace navigation keep many systems open without losing your place.",
      },
      {
        id: "terminal",
        label: "Terminal",
        title: "Fast on slow links",
        body: "Adaptive predictive local echo keeps typing responsive on high-latency SSH, with searchable history and tuned themes.",
      },
      {
        id: "sftp",
        label: "SFTP",
        title: "Files beside the shell",
        body: "A dual-pane browser with concurrent, chunked, resumable transfers and editing in your own local editor.",
      },
      {
        id: "hosts",
        label: "Hosts",
        title: "A fleet, organized",
        body: "Groups, identities, proxies and startup commands. Import from OpenSSH, PuTTY, MobaXterm, SecureCRT or CSV.",
      },
    ],
  },
  capabilities: {
    eyebrow: "Capabilities",
    title: "Everything around the connection.",
    items: [
      {
        title: "Connect",
        body: "Local shells, SSH, Mosh, Telnet and serial. Passwords, keys, certificates, FIDO2 security keys and managed known_hosts.",
      },
      {
        title: "Forward",
        body: "Local, remote and dynamic SOCKS5 port forwarding, started from the host that needs it.",
      },
      {
        title: "Transfer",
        body: "SFTP with concurrent, chunked and resumable transfers. Open ssh://, sftp:// and telnet:// links from other apps.",
      },
      {
        title: "Repeat",
        body: "Snippet packages scoped globally, per group or per host, plus searchable shell history and optional encrypted recording.",
      },
      {
        title: "Sync",
        body: "End-to-end encrypted sync to the storage you choose, with merge strategies, version history and automatic local backups.",
      },
      {
        title: "Assist",
        body: "An optional AI assistant (alpha) for OpenAI, Anthropic, Gemini or Ollama. Every command waits for your review.",
      },
    ],
    providersTitle: "Sync providers",
  },
  clients: {
    eyebrow: "Two clients",
    title: "Same core. Choose your hull.",
    body: "Nauterm ships as two desktop clients with the same features and the same Rust core. Each keeps its own data; both speak the same sync format.",
    rows: {
      ui: "Interface",
      core: "Core",
      data: "Local data",
      release: "Release name",
    },
    nauterm: {
      name: "Nauterm",
      tag: "Flutter",
      ui: "Flutter, calling the core over FFI",
      core: "Shared Rust core",
      data: "Own database, keyring and settings",
      pitch: "The original client, refined across every 0.x release.",
    },
    rs: {
      name: "Nauterm RS",
      tag: "Rust · GPUI",
      ui: "Native Rust with GPUI",
      core: "Shared Rust core, linked directly",
      data: "Own database, keyring and settings",
      pitch: "Native from window to glyph, rendered on the GPU.",
    },
    get: "Get",
    sharing: "Point both at the same sync target and Master Key to share hosts and snippets between them.",
  },
  security: {
    eyebrow: "Security",
    title: "Your infrastructure is not our data.",
    body: "Nauterm has no account and no server of its own. Everything it stores is encrypted on your machine, and sync providers only ever see ciphertext.",
    items: [
      {
        title: "Encrypted at rest",
        body: "The local database uses SQLCipher. Its random key lives in macOS Keychain, Windows Credential Manager or the Linux Secret Service.",
      },
      {
        title: "Encrypted before sync",
        body: "Sync data is sealed with a random data key. Your Master Key only wraps that key and is never stored.",
      },
      {
        title: "Recordings sealed",
        body: "Optional terminal recordings are encrypted before they are written to disk.",
      },
      {
        title: "Minimal analytics",
        body: "Official builds send three startup events with a random install ID. Never hosts, commands, files, credentials or logs.",
      },
    ],
  },
  download: {
    eyebrow: "Download",
    title: "Pick your client and set sail.",
    body: "Every package comes straight from GitHub Releases, with SHA-256 checksums for each file.",
    client: "Client",
    os: "Operating system",
    arch: "Architecture",
    detected: "Detected",
    recommended: "Recommended",
    availableFormats: "Available formats",
    other: "Other formats",
    unavailable: "Not available for this combination.",
    checksum: "SHA-256",
    copy: "Copy",
    copied: "Copied",
    homebrew: "Homebrew",
    homebrewNote: "Update with brew upgrade --cask nauterm.",
    verify: "Verify a download",
    verifyNote: "Run in the folder that contains the package and SHA256SUMS.txt.",
    notes: "Release notes",
    all: "All releases",
    sums: "SHA256SUMS.txt",
    published: "Published",
    files: "{count} packages",
    formats: {
      dmg: "Drag-and-drop disk image",
      "app-zip": "App bundle in a ZIP",
      setup: "Installer with link handlers",
      zip: "Portable, no install",
      appimage: "Portable AppImage in a .tar.gz",
      deb: "Debian, Ubuntu",
      rpm: "Fedora, RHEL, openSUSE",
    },
    tips: {
      macos: "Updates install through Sparkle.",
      windows: "Updates are verified against the published checksums.",
      linux: "Extract the AppImage archive before running it; the .tar.gz keeps its executable bit.",
    },
    unsupported: "Android, iOS and the web are not supported.",
  },
  start: {
    eyebrow: "First connection",
    title: "From install to shell in a minute.",
    steps: [
      "Create a local or remote host.",
      "For SSH, enter the address, user and an authentication method.",
      "Check the fingerprint before trusting a new host key.",
      "Open a terminal, an SFTP session or a port forward.",
      "Optionally, turn on encrypted sync in Settings → Sync & Backup.",
    ],
  },
  community: {
    eyebrow: "Open development",
    title: "Built in the open.",
    body: "Read the code, file an issue, or send a pull request. The roadmap, releases and every change live on GitHub.",
    links: [
      ["Source code", "Browse the Flutter client, Nauterm RS and the shared core"],
      ["Issues", "Report a bug or request a feature"],
      ["Contributing", "Build from source and run the quality gates"],
      ["Changelog", "Every release with notes and checksums"],
    ],
    license: "License",
    licenseBody:
      "MIT with the Commons Clause. You can use, read, modify and share Nauterm freely; selling it, or a service whose value comes from it, is not permitted.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Before you weigh anchor.",
    items: [
      {
        q: "Should I use Nauterm or Nauterm RS?",
        a: "Both have the same features and core; only the interface differs. Nauterm uses Flutter, Nauterm RS renders natively with GPUI. Each keeps its own data, so you can install both side by side.",
      },
      {
        q: "Is Nauterm free?",
        a: "Yes. Nauterm is free to use and the full source is on GitHub under MIT with the Commons Clause, a source-available license.",
      },
      {
        q: "Where is my data stored?",
        a: "Only on your machine, in an encrypted database. Sync is optional and uses storage you configure, such as GitHub, S3 or WebDAV.",
      },
      {
        q: "What does Mosh need?",
        a: "A compatible mosh-server on the remote host. Telnet is unencrypted, so use it only on trusted networks or through a tunnel.",
      },
      {
        q: "Is it stable?",
        a: "Nauterm is in active 0.x development. Read the release notes before upgrading a machine you depend on.",
      },
    ],
  },
  footer: {
    tagline: "A terminal for every harbor.",
    product: "Product",
    resources: "Resources",
    project: "Project",
    releases: "Releases",
    issues: "Issues",
    contributing: "Contributing",
    license: "License",
    readme: "Documentation",
    security: "Security model",
    built: "Built by Korvect",
  },
}

export type Dictionary = typeof en

const zh: Dictionary = {
  meta: {
    title: "Nauterm — 适用于 macOS、Windows 和 Linux 的终端、SSH 与 SFTP 客户端",
    description:
      "Nauterm 是源码可用的桌面终端、SSH、Mosh 与 SFTP 客户端，支持端口转发、代码片段和端到端加密同步，提供 Nauterm 与 Nauterm RS 两个客户端。",
  },
  nav: {
    features: "功能",
    clients: "客户端",
    security: "安全",
    download: "下载",
    faq: "常见问题",
    github: "GitHub",
    menu: "菜单",
    language: "EN",
    languageLabel: "切换语言",
  },
  hero: {
    release: "最新版本",
    notes: "更新内容",
    title: "为每一台服务器，标好航线。",
    body: "桌面终端、SSH 与 SFTP 客户端，内核加密、本地优先。主机、密钥与会话，始终由你掌舵。",
    download: "下载",
    source: "查看源码",
    meta: "免费使用 · 源码可用 · macOS、Windows、Linux",
    scroll: "向下",
  },
  name: {
    eyebrow: "名字的由来",
    title: "Naus 是船，Terminal 是港。",
    body: "Nauterm 由希腊语 naus（船）和 terminal（终端，也是航程的终点）组成。配色沿用同一张海图：深海、海图纸、指引方向的灯塔，以及活动提示符那一道潮线。",
    swatches: [
      ["深海", "每个会话之下的深水"],
      ["海图", "绘制航线的纸面"],
      ["灯塔", "唯一用来导航的光"],
      ["潮线", "岸边闪烁的提示符"],
    ],
  },
  features: {
    eyebrow: "产品",
    title: "一个工作区，走完整段航程。",
    body: "Shell、远程会话、文件与隧道，都跟随你正在操作的主机。",
    tabs: [
      {
        id: "workspace",
        label: "工作区",
        title: "所有会话尽收眼底",
        body: "标签页、分屏与工作区导航，同时打开多台机器也不会迷失。",
      },
      {
        id: "terminal",
        label: "终端",
        title: "慢链路上依然流畅",
        body: "自适应预测本地回显让高延迟 SSH 下的输入依然跟手，并提供可搜索的历史记录和精调的主题。",
      },
      {
        id: "sftp",
        label: "SFTP",
        title: "文件就在 Shell 旁边",
        body: "双栏文件浏览器，支持并发、分块、断点续传，并可用本地编辑器直接编辑远程文件。",
      },
      {
        id: "hosts",
        label: "主机",
        title: "整支舰队，井然有序",
        body: "分组、身份、代理与启动命令。可从 OpenSSH、PuTTY、MobaXterm、SecureCRT 或 CSV 导入。",
      },
    ],
  },
  capabilities: {
    eyebrow: "能力",
    title: "连接周边的一切，都已就绪。",
    items: [
      {
        title: "连接",
        body: "本地 Shell、SSH、Mosh、Telnet 与串口。支持密码、私钥、证书、FIDO2 安全密钥，并托管 known_hosts。",
      },
      {
        title: "转发",
        body: "本地、远程与动态 SOCKS5 端口转发，直接从对应主机启动。",
      },
      {
        title: "传输",
        body: "SFTP 并发、分块、断点续传。可从其他应用打开 ssh://、sftp:// 和 telnet:// 链接。",
      },
      {
        title: "复用",
        body: "按全局、分组或主机划分的代码片段包，可搜索的 Shell 历史，以及可选的加密终端录制。",
      },
      {
        title: "同步",
        body: "端到端加密同步到你选择的存储，支持合并策略、版本历史，并在每次同步前自动本地备份。",
      },
      {
        title: "辅助",
        body: "可选的 AI 助手（Alpha），支持 OpenAI、Anthropic、Gemini 与 Ollama。每条命令都需你确认后才会执行。",
      },
    ],
    providersTitle: "同步服务商",
  },
  clients: {
    eyebrow: "两个客户端",
    title: "同一内核，选择你的船身。",
    body: "Nauterm 提供两个桌面客户端，功能相同，共用同一个 Rust 内核。两者数据各自独立，同步格式完全一致。",
    rows: {
      ui: "界面",
      core: "内核",
      data: "本地数据",
      release: "发布名称",
    },
    nauterm: {
      name: "Nauterm",
      tag: "Flutter",
      ui: "Flutter，通过 FFI 调用内核",
      core: "共享 Rust 内核",
      data: "独立的数据库、钥匙串与设置",
      pitch: "最早的客户端，历经每个 0.x 版本打磨。",
    },
    rs: {
      name: "Nauterm RS",
      tag: "Rust · GPUI",
      ui: "基于 GPUI 的原生 Rust",
      core: "共享 Rust 内核，直接链接",
      data: "独立的数据库、钥匙串与设置",
      pitch: "从窗口到字形全部原生，由 GPU 渲染。",
    },
    get: "下载",
    sharing: "让两个客户端使用同一个同步目标和主密钥，即可共享主机与代码片段。",
  },
  security: {
    eyebrow: "安全",
    title: "你的基础设施，不是我们的数据。",
    body: "Nauterm 没有账号，也没有自己的服务器。所有数据都在你的设备上加密保存，同步服务商只能看到密文。",
    items: [
      {
        title: "静态加密",
        body: "本地数据库使用 SQLCipher 加密，随机密钥保存在 macOS 钥匙串、Windows 凭据管理器或 Linux Secret Service 中。",
      },
      {
        title: "同步前加密",
        body: "同步数据由随机数据密钥加密。主密钥只用于封装这把密钥，从不保存。",
      },
      {
        title: "录制同样加密",
        body: "可选的终端录制在写入磁盘之前即已加密。",
      },
      {
        title: "极简统计",
        body: "官方构建仅在启动时发送三个带随机安装 ID 的事件，从不包含主机、命令、文件、凭据或日志。",
      },
    ],
  },
  download: {
    eyebrow: "下载",
    title: "选好客户端，即刻起航。",
    body: "所有安装包都直接来自 GitHub Releases，每个文件都附带 SHA-256 校验值。",
    client: "客户端",
    os: "操作系统",
    arch: "架构",
    detected: "已识别",
    recommended: "推荐",
    availableFormats: "可用格式",
    other: "其他格式",
    unavailable: "该组合暂无安装包。",
    checksum: "SHA-256",
    copy: "复制",
    copied: "已复制",
    homebrew: "Homebrew",
    homebrewNote: "使用 brew upgrade --cask nauterm 更新。",
    verify: "校验下载文件",
    verifyNote: "在安装包和 SHA256SUMS.txt 所在的目录中运行。",
    notes: "发布说明",
    all: "全部版本",
    sums: "SHA256SUMS.txt",
    published: "发布于",
    files: "{count} 个安装包",
    formats: {
      dmg: "拖放安装的磁盘映像",
      "app-zip": "ZIP 压缩的应用包",
      setup: "安装程序，注册链接处理",
      zip: "便携版，免安装",
      appimage: ".tar.gz 中的便携 AppImage",
      deb: "Debian、Ubuntu",
      rpm: "Fedora、RHEL、openSUSE",
    },
    tips: {
      macos: "通过 Sparkle 自动更新。",
      windows: "更新包会按发布的校验值进行验证。",
      linux: "运行前请先解压 AppImage 压缩包，.tar.gz 用于保留可执行权限。",
    },
    unsupported: "暂不支持 Android、iOS 与网页端。",
  },
  start: {
    eyebrow: "第一次连接",
    title: "从安装到 Shell，只需一分钟。",
    steps: [
      "创建一个本地或远程主机。",
      "对于 SSH，填写地址、用户名和认证方式。",
      "信任新的主机密钥前，先核对指纹。",
      "打开终端、SFTP 会话或端口转发。",
      "可选：在 设置 → 同步与备份 中开启加密同步。",
    ],
  },
  community: {
    eyebrow: "公开开发",
    title: "在阳光下构建。",
    body: "阅读代码、提交 Issue 或发起 Pull Request。路线图、版本发布和每一次改动都在 GitHub 上。",
    links: [
      ["源代码", "浏览 Flutter 客户端、Nauterm RS 与共享内核"],
      ["Issues", "报告问题或提出功能建议"],
      ["贡献指南", "从源码构建并运行质量检查"],
      ["更新日志", "每个版本的说明与校验值"],
    ],
    license: "许可证",
    licenseBody:
      "MIT 附加 Commons Clause。你可以自由使用、阅读、修改和分享 Nauterm；但不得出售它，或出售主要价值来自它的服务。",
  },
  faq: {
    eyebrow: "常见问题",
    title: "起锚之前。",
    items: [
      {
        q: "该选 Nauterm 还是 Nauterm RS？",
        a: "两者功能和内核相同，只是界面技术不同：Nauterm 基于 Flutter，Nauterm RS 使用 GPUI 原生渲染。两者数据互相独立，可以同时安装。",
      },
      {
        q: "Nauterm 免费吗？",
        a: "免费。完整源码以 MIT 附加 Commons Clause（一种源码可用许可证）发布在 GitHub 上。",
      },
      {
        q: "我的数据保存在哪里？",
        a: "只保存在你的设备上，并且是加密的。同步是可选的，使用你自己配置的存储，例如 GitHub、S3 或 WebDAV。",
      },
      {
        q: "使用 Mosh 需要什么？",
        a: "远程主机上需要安装兼容的 mosh-server。Telnet 不加密，请只在可信网络或安全隧道中使用。",
      },
      {
        q: "现在稳定吗？",
        a: "Nauterm 仍处于活跃的 0.x 开发阶段。在重要的机器上升级前，请先阅读发布说明。",
      },
    ],
  },
  footer: {
    tagline: "为每一座港口准备的终端。",
    product: "产品",
    resources: "资源",
    project: "项目",
    releases: "版本发布",
    issues: "问题反馈",
    contributing: "贡献指南",
    license: "许可证",
    readme: "文档",
    security: "安全模型",
    built: "由 Korvect 打造",
  },
}

const dictionaries: Record<Lang, Dictionary> = { en, zh }
const STORAGE_KEY = "nauterm.lang"

function initialLang(): Lang {
  const param = new URLSearchParams(window.location.search).get("lang")
  if (param === "zh" || param === "en") return param
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === "zh" || stored === "en") return stored
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en"
}

type I18n = { lang: Lang; t: Dictionary; setLang: (lang: Lang) => void }

const I18nContext = createContext<I18n | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    const t = dictionaries[lang]
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en"
    document.title = t.meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t.meta.description)
  }, [lang])

  const value = useMemo<I18n>(
    () => ({
      lang,
      t: dictionaries[lang],
      setLang: (next) => {
        setLangState(next)
        try {
          localStorage.setItem(STORAGE_KEY, next)
        } catch {
          // Ignore unavailable storage.
        }
      },
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error("useI18n must be used inside I18nProvider")
  return context
}

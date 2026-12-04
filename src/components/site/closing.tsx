import { useReducedMotion } from "motion/react"
import * as m from "motion/react-m"
import { ArrowUpRight, Scale } from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Logo } from "@/components/site/header"
import { Container, GithubIcon, Reveal, SectionHeading } from "@/components/site/primitives"
import { useI18n } from "@/lib/i18n"
import { GITHUB_URL, RELEASES_URL } from "@/lib/releases"

const COMMUNITY_LINKS = [
  GITHUB_URL,
  `${GITHUB_URL}/issues`,
  `${GITHUB_URL}/blob/main/CONTRIBUTING.md`,
  RELEASES_URL,
]

export function GetStarted() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  return (
    <section aria-labelledby="start-title" className="relative border-b border-border py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="start-title" index="06" eyebrow={t.start.eyebrow} title={t.start.title} stacked />
        </div>
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border font-mono text-sm lg:col-span-7">
          {t.start.steps.map((step, index) => (
            <m.li
              key={step}
              initial={reduce ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="flex items-baseline gap-5 bg-abyss-800 px-6 py-5"
            >
              <span className="text-tide-400">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-sans text-[15px] text-chart-100/85">{step}</span>
            </m.li>
          ))}
          <li aria-hidden="true" className="flex items-center gap-2 bg-abyss-950 px-6 py-4 text-xs text-chart-100/50">
            <span className="text-tide-400">~</span>
            <span>ssh deploy@harbor.example.com</span>
            <span className="inline-block h-3.5 w-2 animate-blink bg-tide-400" />
          </li>
        </ol>
      </Container>
    </section>
  )
}

export function Community() {
  const { t } = useI18n()
  return (
    <section aria-labelledby="community-title" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading id="community-title" index="07" eyebrow={t.community.eyebrow} title={t.community.title} body={t.community.body} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {t.community.links.map(([title, body], index) => (
            <Reveal key={title} delay={index * 0.05} className="bg-background">
              <a
                href={COMMUNITY_LINKS[index]}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col gap-10 p-6 transition-colors hover:bg-abyss-800"
              >
                <span className="flex items-center justify-between">
                  {index === 0 ? (
                    <GithubIcon className="size-5 text-chart-100/60" />
                  ) : (
                    <span className="font-mono text-[11px] text-muted-foreground">0{index + 1}</span>
                  )}
                  <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-beacon-400" />
                </span>
                <span>
                  <span className="font-display block text-2xl font-medium">{title}</span>
                  <span className="mt-2 block text-sm leading-6 text-muted-foreground">{body}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <a
            href={`${GITHUB_URL}/blob/main/LICENSE`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-start gap-4 rounded-2xl border border-border p-6 transition-colors hover:border-beacon-500/40"
          >
            <Scale className="mt-0.5 size-5 shrink-0 text-beacon-400" />
            <span>
              <span className="block font-semibold">{t.community.license}</span>
              <span className="mt-1 block max-w-3xl text-sm leading-6 text-muted-foreground">{t.community.licenseBody}</span>
            </span>
          </a>
        </Reveal>
      </Container>
    </section>
  )
}

export function Faq() {
  const { t } = useI18n()
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative border-t border-border py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" index="08" eyebrow={t.faq.eyebrow} title={t.faq.title} stacked />
        </div>
        <Reveal className="lg:col-span-8">
          <Accordion className="border-t border-border">
            {t.faq.items.map((item) => (
              <AccordionItem key={item.q} value={item.q} className="border-b border-border">
                <AccordionTrigger className="py-6 text-lg font-medium hover:no-underline">{item.q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-[15px] leading-7 text-muted-foreground">
                  <p>{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  )
}

export function Footer() {
  const { t, lang, setLang } = useI18n()
  const columns = [
    {
      title: t.footer.product,
      links: [
        [t.nav.features, "#features"],
        [t.nav.clients, "#clients"],
        [t.nav.download, "#download"],
        [t.nav.faq, "#faq"],
      ],
    },
    {
      title: t.footer.resources,
      links: [
        [t.footer.readme, `${GITHUB_URL}#readme`],
        [t.footer.security, `${GITHUB_URL}#privacy-and-security`],
        [t.footer.releases, RELEASES_URL],
        [t.footer.issues, `${GITHUB_URL}/issues`],
      ],
    },
    {
      title: t.footer.project,
      links: [
        ["GitHub", GITHUB_URL],
        [t.footer.contributing, `${GITHUB_URL}/blob/main/CONTRIBUTING.md`],
        [t.footer.license, `${GITHUB_URL}/blob/main/LICENSE`],
        ["Korvect", "https://github.com/korvect"],
      ],
    },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-border bg-abyss-950">
      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="font-display mt-5 max-w-xs text-xl text-chart-100/70 italic">{t.footer.tagline}</p>
          <div className="mt-6 flex gap-2 text-sm">
            {(["en", "zh"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className="rounded-md border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground aria-pressed:border-beacon-500/50 aria-pressed:text-foreground"
              >
                {code === "en" ? "English" : "简体中文"}
              </button>
            ))}
          </div>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="eyebrow text-muted-foreground">{column.title}</p>
              <ul className="mt-4 grid gap-2.5 text-sm">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="text-chart-100/75 transition-colors hover:text-beacon-400"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-border py-6 font-mono text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Korvect · {t.footer.built}</span>
        <span>MIT + Commons Clause</span>
      </Container>
      <p
        aria-hidden="true"
        className="font-display pointer-events-none -mb-[0.22em] text-center text-[22vw] leading-none font-medium tracking-[-0.05em] text-chart-100/[0.04] select-none"
      >
        Nauterm
      </p>
    </footer>
  )
}

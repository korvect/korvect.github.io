import { LazyMotion, domAnimation } from "motion/react"

import { Community, Faq, Footer, GetStarted } from "@/components/site/closing"
import { Download } from "@/components/site/download"
import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Capabilities, Clients, NameSection, Product, Security } from "@/components/site/sections"
import { I18nProvider } from "@/lib/i18n"
import { DownloadTargetProvider } from "@/lib/target"

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <I18nProvider>
        <DownloadTargetProvider>
          <a
            href="#main"
            className="sr-only z-[60] rounded-md bg-beacon-500 px-4 py-2 text-abyss-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">
            <Hero />
            <NameSection />
            <Product />
            <Capabilities />
            <Clients />
            <Security />
            <Download />
            <GetStarted />
            <Community />
            <Faq />
          </main>
          <Footer />
        </DownloadTargetProvider>
      </I18nProvider>
    </LazyMotion>
  )
}

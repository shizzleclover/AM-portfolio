"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Github, Linkedin, Mail, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import dynamic from "next/dynamic"

const FluidGlass = dynamic(() => import("@/components/fluid-glass"), { ssr: false })

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="group/spotlight relative">
      {/* Cursor spotlight glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 lg:absolute"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(56, 189, 248, 0.06), transparent 80%)`,
        }}
      />

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">

          {/* ============ LEFT PANEL (STICKY) ============ */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
            <div>
              {/* Profile image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative mb-8 w-28 h-28 rounded-full overflow-hidden ring-2 ring-primary/20 shadow-lg"
              >
                <Image
                  src="/profile.jpg"
                  alt="Murewa Ajala"
                  fill
                  priority
                  className="object-cover"
                  sizes="112px"
                />
              </motion.div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                <a href="/" className="text-foreground hover:text-primary transition-colors">Murewa Ajala</a>
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-foreground/90 sm:text-xl">
                Technical Product Manager
              </h2>
              <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
                I build scalable SaaS platforms, AI-native products, and Web3 infrastructure that solve real problems.
              </p>

              {/* Section Navigation */}
              <nav className="nav hidden lg:block" aria-label="In-page jump links">
                <ul className="mt-16 w-max">
                  {["about", "experience", "projects"].map((section) => (
                    <li key={section}>
                      <a className="group flex items-center py-3" href={`#${section}`}>
                        <span className="nav-indicator mr-4 h-px w-8 bg-muted-foreground/30 transition-all group-hover:w-16 group-hover:bg-primary group-focus-visible:w-16 group-focus-visible:bg-primary" />
                        <span className="nav-text text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-primary group-focus-visible:text-primary">
                          {section}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Social Links */}
            <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social media">
              <li>
                <a href="https://github.com/shizzleclover" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Github className="h-6 w-6" />
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/murewaajala/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Linkedin className="h-6 w-6" />
                </a>
              </li>
              <li>
                <a href="mailto:murewatajala@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Mail className="h-6 w-6" />
                </a>
              </li>
              <li className="ml-2">
                <ThemeToggle />
              </li>
            </ul>
          </header>

          {/* ============ RIGHT PANEL (SCROLLABLE) ============ */}
          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">

            {/* ABOUT */}
            <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About me">
              <StickyHeader>About</StickyHeader>
              <div className="space-y-4">
                <p>
                  I am a Technical Product Manager and former Lead Engineer with 5 years building products across fintech, edtech, clinical AI, and Web3. I own the full product lifecycle, from market discovery and technical scoping through delivery and iteration.
                </p>
                <p>
                  My core focus is on <HighlightLink>platform and developer experience</HighlightLink> work: API design, internal tooling, shared foundations, and the infrastructure that makes engineering teams faster.
                </p>
                <p>
                  I think in <HighlightLink>MCP and agent interfaces</HighlightLink>, run AI-native workflows by default, and have shipped consistently in agile cross-functional teams where engineers are the primary customer. Currently building products at{" "}
                  <HighlightLink href="https://cubbes.com">Cubbes Technologies</HighlightLink> (100k+ users) and my own ventures at{" "}
                  <HighlightLink>Arcturian Limited</HighlightLink>.
                </p>
              </div>
            </section>

            {/* EXPERIENCE */}
            <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Work experience">
              <StickyHeader>Experience</StickyHeader>
              <div>
                <ol className="group/list">
                  <ExperienceItem
                    dateRange="2026"
                    title="Technical PM & Web3 Lead"
                    company="Jules Luxury"
                    description="Directed product strategy for a dual Web2/Web3 luxury fashion ecosystem. Designed an automated pipeline where traditional online purchases invisibly mint Solana NFTs and allocate JLT token rewards. Managed dual EC2 and Vercel infrastructure, treasury operations, and admin tooling."
                    tags={["Solana", "NFTs", "Next.js", "Tokenomics", "EC2"]}
                  />
                  <ExperienceItem
                    dateRange="2026"
                    title="Product Manager & Lead Dev"
                    company="BMRMS"
                    description="Owned the product vision for a Blockchain Medical Records Management System. Built the Next.js frontend and Solidity smart contracts. Delivered tamper-proof audit trails via IPFS storage and Ethereum, ensuring patient consent is permanently logged on-chain."
                    tags={["Solidity", "IPFS", "React", "Node.js", "MongoDB"]}
                  />
                  <ExperienceItem
                    dateRange="Jan 2026 - Present"
                    title="Mobile Engineer (Product-Focused)"
                    company="Cubbes Technologies"
                    companyUrl="https://cubbes.com"
                    description="Product-driven developer on Africa's top digital learning platform serving 100k+ users. Built the Pay fintech layer end-to-end (peer transfers, airtime top-ups) and a comprehensive AI study suite. Drove analytics instrumentation across 30+ core user actions."
                    tags={["Flutter", "Fintech", "Analytics", "AI Features"]}
                  />
                  <ExperienceItem
                    dateRange="2025 - Present"
                    title="Co-Founder & Technical Product Lead"
                    company="CortexAI"
                    description="Leading product engineering for BRAIN, a retrieval-augmented AI framework for breast cancer diagnosis. Translated complex radiologist workflows into engineering PRDs. Built a React/Cornerstone.js frontend with DICOM rendering and a PHI-compliant backend API."
                    tags={["PyTorch", "DICOM", "React", "Clinical AI"]}
                  />
                  <ExperienceItem
                    dateRange="2025 - Present"
                    title="Founder & Head of Product"
                    company="Arcturian Limited"
                    description="Tech venture studio building fintech and AI products for Africa. Defined product vision and roadmaps across Yami (P2P lending), Health OS (clinical AI copilot), and Basi (AI underwriting). Ran audit-and-fix cycles that resolved critical auth vulnerabilities pre-launch."
                    tags={["Product Strategy", "NestJS", "PostgreSQL"]}
                  />
                  <ExperienceItem
                    dateRange="Apr - Sep 2024"
                    title="Product & Engineering Intern"
                    company="Cardify (Fintech)"
                    description="Contributed to a cross-border fintech processing 1M+ transactions. Identified a critical token expiry defect via support ticket analysis and helped rebuild the authentication flow. Introduced PR standards cutting review turnaround from 3 days to under 24 hours."
                    tags={["Flutter", "BLoC", "Fintech", "Code Review"]}
                  />
                </ol>
                <div className="mt-12">
                  <Link href="/approach" className="inline-flex items-baseline font-semibold text-foreground group/link text-sm leading-tight hover:text-primary transition-colors">
                    <span>Read My Full Approach{" "}
                      <span className="inline-block">
                        <ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1" />
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </section>

            {/* PROJECTS */}
            <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Selected projects">
              <StickyHeader>Projects</StickyHeader>
              <div>
                <ul className="group/list">
                  <ProjectItem
                    title="Yami P2P Lending"
                    url="https://yami.finance/demo"
                    description="My own product venture tackling the student credit gap. Architected a 1:1 order-book matching marketplace with a proprietary behavioral trust scoring framework. 530+ automated tests, 17 database migrations, Paystack Ideathon finalist."
                    tags={["NestJS", "Flutter", "PostgreSQL", "Redis"]}
                    meta="Founder / Paystack Ideathon Finalist"
                  />
                  <ProjectItem
                    title="BMRMS"
                    url="https://github.com/shizzleclover/BMRMS-BE/"
                    description="Blockchain Medical Records Management System. Built the Next.js frontend, Node.js backend, and Ethereum Solidity smart contracts. Patient consent and record access are permanently logged on-chain via IPFS, ensuring tamper-proof audit trails."
                    tags={["Solidity", "IPFS", "React", "Node.js", "MongoDB"]}
                    meta="PM & Lead Dev"
                  />
                  <ProjectItem
                    title="Jules Luxury Fashion"
                    description="Dual Web2/Web3 luxury e-commerce ecosystem. Automated Solana NFT minting from traditional purchases, Super Rare gamified drops, JLT crypto rewards, and full treasury management admin panels."
                    tags={["Solana", "Next.js", "NFTs", "Vercel / EC2"]}
                    meta="TPM & Web3 Architect"
                    notice="Repository access disabled by project owner."
                  />
                  <ProjectItem
                    title="BRAIN (CortexAI)"
                    description="Explainable AI diagnostic framework for breast cancer using mammography. Modified SwinV2 Transformer with FAISS case retrieval, Cornerstone.js DICOM viewer, and PHI-compliant data routing. UCH clinical validation in preparation."
                    tags={["PyTorch", "SwinV2", "FAISS", "Cornerstone.js"]}
                    meta="Co-Founder / Technical Lead"
                    notice="Private repository. Pre-publication research under NDA."
                  />
                  <ProjectItem
                    title="CineAfrica"
                    description="Full streaming platform built end-to-end. Frontend (Next.js), backend (Node.js), payment infrastructure (Paystack, Flutterwave, Stripe), anti-piracy tooling, and CI/CD deployment pipeline."
                    tags={["Next.js", "Node.js", "Docker", "Stripe"]}
                    meta="Technical Lead"
                    notice="Codebase handed over to client post-delivery."
                  />
                  <ProjectItem
                    title="Suncoop Solar Finance"
                    description="Full-stack solar finance PWA covering onboarding, KYC (Prembly/VerifyME), wallet funding, BNPL checkout, and solar crowdfunding. Integrated Nomba OAuth2 payments and Sendchamp messaging."
                    tags={["NestJS", "Next.js", "PostgreSQL", "Fly.io"]}
                    meta="Full-Stack / Client Project"
                    notice="Codebase handed over to client post-delivery."
                  />
                </ul>
              </div>
            </section>

            {/* FOOTER ON MOBILE */}
            <footer className="max-w-md pb-16 text-sm text-muted-foreground/80 sm:pb-0">
              <p>
                Built with <HighlightLink href="https://nextjs.org">Next.js</HighlightLink>,{" "}
                <HighlightLink href="https://tailwindcss.com">Tailwind CSS</HighlightLink>, and{" "}
                <HighlightLink href="https://www.framer.com/motion/">Framer Motion</HighlightLink>. Deployed on{" "}
                <HighlightLink href="https://vercel.com">Vercel</HighlightLink>.
              </p>
            </footer>
          </main>
        </div>
      </div>

      {/* Subtle FluidGlass background */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
        <FluidGlass mode="lens" lensProps={{ scale: 0.25, ior: 1.15, thickness: 5, chromaticAberration: 0.1, anisotropy: 0.01 }} />
      </div>
    </div>
  )
}

/* ========== REUSABLE COMPONENTS ========== */

function StickyHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
      <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">{children}</h2>
    </div>
  )
}

function HighlightLink({ href, children }: { href?: string; children: React.ReactNode }) {
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-primary transition-colors">{children}</a>
  }
  return <span className="font-medium text-foreground">{children}</span>
}

function ExperienceItem({
  dateRange, title, company, companyUrl, description, tags,
}: {
  dateRange: string; title: string; company: string; companyUrl?: string; description: string; tags: string[]
}) {
  return (
    <li className="mb-12">
      <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
        <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2">
          {dateRange}
        </header>
        <div className="z-10 sm:col-span-6">
          <h3 className="font-medium leading-snug text-foreground">
            <div>
              {companyUrl ? (
                <a className="inline-flex items-baseline font-medium leading-tight text-foreground group/link text-base hover:text-primary transition-colors" href={companyUrl} target="_blank" rel="noopener noreferrer">
                  <span>{title} · <span className="inline-block">{company}<ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1 translate-y-px" /></span></span>
                </a>
              ) : (
                <span className="inline-flex items-baseline font-medium leading-tight text-foreground text-base">{title} · {company}</span>
              )}
            </div>
          </h3>
          <p className="mt-2 text-sm leading-normal">{description}</p>
          <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
            {tags.map((tag) => (
              <li key={tag} className="mr-1.5 mt-2">
                <div className="flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium leading-5 text-primary">{tag}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  )
}

function ProjectItem({
  title, url, description, tags, meta, notice,
}: {
  title: string; url?: string; description: string; tags: string[]; meta: string; notice?: string
}) {
  return (
    <li className="mb-12">
      <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-card lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
        <div className="z-10 sm:order-2 sm:col-span-6">
          <h3>
            {url ? (
              <a className="inline-flex items-baseline font-medium leading-tight text-foreground group/link text-base hover:text-primary transition-colors" href={url} target="_blank" rel="noopener noreferrer">
                <span>{title}{" "}<span className="inline-block"><ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1 translate-y-px" /></span></span>
              </a>
            ) : (
              <span className="inline-flex items-baseline font-medium leading-tight text-foreground text-base">{title}</span>
            )}
          </h3>
          <p className="mt-2 text-sm leading-normal">{description}</p>
          {notice && (
            <p className="mt-2 text-xs italic text-muted-foreground/70">{notice}</p>
          )}
          <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
            {tags.map((tag) => (
              <li key={tag} className="mr-1.5 mt-2">
                <div className="flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium leading-5 text-primary">{tag}</div>
              </li>
            ))}
          </ul>
        </div>
        <div className="z-10 sm:order-1 sm:col-span-2 flex items-start">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mt-1">{meta}</span>
        </div>
      </div>
    </li>
  )
}

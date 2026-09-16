"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, ExternalLink } from "lucide-react"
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
      {/* Cursor spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 lg:absolute"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(56, 189, 248, 0.06), transparent 80%)`,
        }}
      />

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">

          {/* ===== LEFT PANEL (STICKY) ===== */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative mb-6 w-24 h-24 rounded-full overflow-hidden ring-2 ring-primary/20 shadow-lg"
              >
                <Image src="/profile.jpg" alt="Murewa Ajala" fill priority className="object-cover" sizes="96px" />
              </motion.div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                <a href="/" className="text-foreground hover:text-primary transition-colors">Murewa Ajala</a>
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-foreground/90">Technical Product Manager</h2>
              <p className="mt-1 text-sm text-muted-foreground">Fintech · Payments · Blockchain · AI · Platform & API</p>
              <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
                I build and lead technical products at the intersection of product strategy and engineering execution.
              </p>

              <nav className="nav hidden lg:block" aria-label="In-page jump links">
                <ul className="mt-16 w-max">
                  {[
                    { id: "profile", label: "Product Profile" },
                    { id: "yami", label: "Yami" },
                    { id: "blockchain", label: "Blockchain & Web3" },
                    { id: "cardify", label: "Cardify" },
                    { id: "arcturian", label: "Arcturian" },
                    { id: "cortex-cubbes", label: "CortexAI & Cubbes" },
                    { id: "toolkit", label: "Product Toolkit" },
                  ].map((section) => (
                    <li key={section.id}>
                      <a className="group flex items-center py-3" href={`#${section.id}`}>
                        <span className="nav-indicator mr-4 h-px w-8 bg-muted-foreground/30 transition-all group-hover:w-16 group-hover:bg-primary group-focus-visible:w-16 group-focus-visible:bg-primary" />
                        <span className="nav-text text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-primary group-focus-visible:text-primary">
                          {section.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social media">
              <li><a href="https://github.com/shizzleclover" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Github className="h-5 w-5" /></a></li>
              <li><a href="https://www.linkedin.com/in/murewaajala/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin className="h-5 w-5" /></a></li>
              <li><a href="mailto:murewatajala@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors"><Mail className="h-5 w-5" /></a></li>
              <li className="flex items-center gap-2 text-xs text-muted-foreground/70"><MapPin className="h-3.5 w-3.5" />Lagos, Nigeria</li>
              <li className="ml-2"><ThemeToggle /></li>
            </ul>
          </header>

          {/* ===== RIGHT PANEL (SCROLLABLE) ===== */}
          <main id="content" className="pt-24 lg:w-[52%] lg:py-24">

            {/* 01 / PRODUCT PROFILE */}
            <section id="profile" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <StickyHeader>01 / Product Profile</StickyHeader>
              <div className="space-y-4">
                <p>
                  I build and lead technical products at the intersection of product strategy and engineering. My experience spans fintech, payments, lending, AI, SaaS, and developer/platform infrastructure, with ownership from discovery and technical scoping through delivery and iteration.
                </p>

                <h3 className="!mt-8 text-sm font-bold uppercase tracking-widest text-foreground">Core product strengths</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2"><span className="text-primary mt-1">&#9656;</span><span>Product strategy, vision, roadmapping, PRDs, backlog prioritisation, and delivery sequencing.</span></li>
                  <li className="flex gap-2"><span className="text-primary mt-1">&#9656;</span><span><Hl>Fintech and payments:</Hl> payment rails, wallets, KYC, lending, transaction flows, and financial infrastructure.</span></li>
                  <li className="flex gap-2"><span className="text-primary mt-1">&#9656;</span><span><Hl>Technical product management:</Hl> REST/GraphQL APIs, system architecture, API contracts, platform foundations, and developer experience.</span></li>
                  <li className="flex gap-2"><span className="text-primary mt-1">&#9656;</span><span>Cross-functional leadership across founders, engineers, ML teams, clinicians, designers, and operational stakeholders.</span></li>
                  <li className="flex gap-2"><span className="text-primary mt-1">&#9656;</span><span><Hl>Blockchain/Web3:</Hl> Ethereum ecosystem, Solidity, DeFi concepts, smart-contract-oriented product development, and blockchain projects.</span></li>
                </ul>

                <h3 className="!mt-8 text-sm font-bold uppercase tracking-widest text-foreground">Selected experience</h3>
                <ul className="space-y-1.5 text-sm">
                  <li><Hl>Arcturian Limited</Hl> — Founder & Head of Product</li>
                  <li><Hl>CortexAI</Hl> — Co-Founder & Technical Product Lead</li>
                  <li><Hl>Cubbes Technologies</Hl> — Mobile Engineer (Product-Focused)</li>
                  <li><Hl>Cardify</Hl> — Mobile Engineering Lead & Agile PM</li>
                </ul>
              </div>
            </section>

            {/* 02 / YAMI */}
            <section id="yami" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <StickyHeader>02 / Yami</StickyHeader>
              <div>
                <div className="group relative mb-8 pb-1 transition-all lg:hover:!opacity-100">
                  <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition lg:-inset-x-6 lg:block lg:group-hover:bg-card lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-foreground">P2P Student Lending Marketplace</h3>
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-4">
                      Founder / Product Lead & Primary Backend Engineer · Paystack Ideathon 2025 Finalist
                    </p>

                    <p className="text-sm mb-4">Yami is a peer-to-peer lending marketplace designed around student financing. The product concept combines lending, trust scoring, KYC, fraud controls, dispute resolution, and direct financial flows into a single product experience.</p>

                    <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mt-6 mb-3">Product ownership</h4>
                    <ul className="space-y-1.5 text-sm">
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Scoped the end-to-end lending marketplace and defined the product model.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Designed the trust-scoring framework to create behavioral credit infrastructure for borrowers.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Defined dispute-resolution and fraud-detection mechanisms around lending transactions.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Scoped KYC API integrations and the financial workflow connecting borrowers, lenders, and institutional payment flows.</li>
                    </ul>

                    <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mt-6 mb-3">Technical execution</h4>
                    <ul className="space-y-1.5 text-sm">
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Architected the platform around a 1:1 order-book lending model.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Delivered 530+ automated tests and 17 database migrations through a phased build.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Designed the system with financial transaction integrity and Nigerian-specific lending considerations.</li>
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href="https://yami.finance/demo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-foreground transition-colors">
                        Interactive Demo <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <ul className="mt-4 flex flex-wrap">
                      {["NestJS", "Flutter", "PostgreSQL", "Redis", "Paystack"].map(t => <Tag key={t}>{t}</Tag>)}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* 03 / BLOCKCHAIN & WEB3 */}
            <section id="blockchain" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <StickyHeader>03 / Blockchain & Web3</StickyHeader>
              <div className="space-y-4">
                <p>My blockchain experience includes hands-on work with blockchain projects, including Ethereum, Solidity, DeFi, and decentralized application architecture.</p>

                <h4 className="!mt-6 text-xs font-bold uppercase tracking-widest text-foreground">Areas of experience</h4>
                <ul className="space-y-1.5 text-sm">
                  <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Ethereum ecosystem and decentralized application architecture.</li>
                  <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Solidity and smart-contract development.</li>
                  <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>DeFi primitives, decentralized financial product models, and on-chain transaction concepts.</li>
                  <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Product thinking for blockchain: translating protocol and smart-contract capabilities into user-facing products.</li>
                </ul>

                <h4 className="!mt-6 text-xs font-bold uppercase tracking-widest text-foreground">Product perspective</h4>
                <p className="text-sm">My approach to Web3 product work is to treat the protocol layer, smart-contract constraints, user experience, security considerations, and economic incentives as one product system. This lets me work across both the product and engineering conversations rather than treating blockchain as a standalone technical layer.</p>

                {/* BMRMS + Jules inline */}
                <h4 className="!mt-6 text-xs font-bold uppercase tracking-widest text-foreground">Project evidence</h4>
                <ol className="group/list mt-2">
                  <ProjectCard
                    title="BMRMS"
                    subtitle="Blockchain Medical Records Management System"
                    role="PM & Lead Developer"
                    url="https://github.com/shizzleclover/BMRMS-BE/"
                    description="Built the Next.js frontend, Node.js backend, and Ethereum Solidity smart contracts. Patient consent and record access are permanently logged on-chain via IPFS, ensuring tamper-proof audit trails."
                    tags={["Solidity", "IPFS", "React", "Node.js", "MongoDB"]}
                  />
                  <ProjectCard
                    title="Jules Luxury Fashion"
                    subtitle="Dual Web2/Web3 Luxury E-Commerce"
                    role="TPM & Web3 Architect"
                    description="Directed product strategy for a luxury ecosystem. Designed an automated pipeline where purchases invisibly mint Solana NFTs and allocate JLT token rewards. Managed dual EC2/Vercel infrastructure and treasury operations."
                    tags={["Solana", "NFTs", "Next.js", "Tokenomics"]}
                    notice="Repository access disabled by project owner."
                  />
                </ol>
              </div>
            </section>

            {/* 04 / CARDIFY */}
            <section id="cardify" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <StickyHeader>04 / Cardify</StickyHeader>
              <div className="group relative pb-1 transition-all lg:hover:!opacity-100">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition lg:-inset-x-6 lg:block lg:group-hover:bg-card lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-foreground">Cross-border Fintech & Payments</h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-4">Mobile Engineering Lead & Agile PM · 5-person team</p>

                  <p className="text-sm mb-4">Cardify was a cross-border fintech product processing more than 1M transactions across 5+ currencies, with product areas spanning payments, KYC, and card management.</p>

                  <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mt-6 mb-3">What I owned</h4>
                  <ul className="space-y-1.5 text-sm">
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Led sprint planning, backlog grooming, and technical refinement.</li>
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Delivered 50+ production screens across payments, KYC, and card-management flows.</li>
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Analyzed support-ticket patterns to identify a token-expiry defect affecting authentication and onboarding.</li>
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Reprioritized the backlog and led the rebuild of the authentication flow, removing the top driver of user support tickets.</li>
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Introduced PR standards and weekly code review cadence, reducing average review turnaround from 3 days to under 24 hours.</li>
                  </ul>

                  <ul className="mt-4 flex flex-wrap">
                    {["Flutter", "BLoC", "Payments", "KYC", "Cards"].map(t => <Tag key={t}>{t}</Tag>)}
                  </ul>
                </div>
              </div>
            </section>

            {/* 05 / ARCTURIAN */}
            <section id="arcturian" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <StickyHeader>05 / Arcturian</StickyHeader>
              <div className="group relative pb-1 transition-all lg:hover:!opacity-100">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition lg:-inset-x-6 lg:block lg:group-hover:bg-card lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-foreground">Fintech & AI Venture Studio</h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-4">Founder & Head of Product</p>

                  <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">Product leadership</h4>
                  <ul className="space-y-1.5 text-sm">
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Defined product vision, strategy, and roadmap across portfolio ventures including Yami, Health OS, and Basi.</li>
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Owned scoping, backlog prioritisation, and delivery sequencing across multiple product workstreams.</li>
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Established ProductOps and QA processes across the studio.</li>
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Led structured audit-and-fix cycles addressing critical platform vulnerabilities before production.</li>
                    <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Scoped third-party integrations across BaaS, KYC, and payment rails and managed vendor relationships and commercial contracts.</li>
                  </ul>

                  <ul className="mt-4 flex flex-wrap">
                    {["Product Strategy", "NestJS", "PostgreSQL", "BaaS", "KYC"].map(t => <Tag key={t}>{t}</Tag>)}
                  </ul>
                </div>
              </div>
            </section>

            {/* 06 / CORTEXAI & CUBBES */}
            <section id="cortex-cubbes" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <StickyHeader>06 / CortexAI & Cubbes</StickyHeader>
              <div className="space-y-12">
                {/* CortexAI */}
                <div className="group relative pb-1 transition-all lg:hover:!opacity-100">
                  <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition lg:-inset-x-6 lg:block lg:group-hover:bg-card lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-semibold text-foreground">CortexAI</h3>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-4">Co-Founder & Technical Product Lead</p>
                    <p className="text-sm mb-4">Owned the roadmap and technical requirements for the clinical user layer of an AI research product. Translated radiologist workflows into scoped engineering PRDs and coordinated delivery across ML, clinical, and product workstreams.</p>
                    <ul className="space-y-1.5 text-sm">
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Aligned ML engineers, clinical radiologists, and product stakeholders around real diagnostic workflows.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Scoped a PHI-compliant backend API and DICOM routing layer covering metadata handling and audit logging.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Defined the clinical annotation environment and structured AI prediction interface for traceable model review.</li>
                    </ul>
                    <ul className="mt-4 flex flex-wrap">
                      {["PyTorch", "DICOM", "React", "Clinical AI", "FAISS"].map(t => <Tag key={t}>{t}</Tag>)}
                    </ul>
                    <p className="mt-3 text-xs italic text-muted-foreground/70">Private repository. Pre-publication research under NDA.</p>
                  </div>
                </div>

                {/* Cubbes */}
                <div className="group relative pb-1 transition-all lg:hover:!opacity-100">
                  <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition lg:-inset-x-6 lg:block lg:group-hover:bg-card lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-semibold text-foreground">Cubbes Technologies</h3>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-4">Mobile Engineer (Product-Focused) · 100,000+ users</p>
                    <p className="text-sm mb-4">End-to-end delivery of the Pay fintech layer and AI study suite on Africa's top digital learning platform, from product specification through production.</p>
                    <ul className="space-y-1.5 text-sm">
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Delivered peer transfers, fee payments, airtime top-ups, and AI study features.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Drove analytics instrumentation across 30+ core user actions to support structured discovery and iteration.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Led platform architecture changes and core-flow redesigns to reduce complexity and improve performance.</li>
                      <li className="flex gap-2"><span className="text-primary mt-0.5">&#9656;</span>Owned feature test-coverage criteria and maintained multi-week production stability across release cycles.</li>
                    </ul>
                    <ul className="mt-4 flex flex-wrap">
                      {["Flutter", "Fintech", "Analytics", "AI Features"].map(t => <Tag key={t}>{t}</Tag>)}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* 07 / PRODUCT TOOLKIT */}
            <section id="toolkit" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
              <StickyHeader>07 / Product Toolkit</StickyHeader>
              <div className="space-y-6">
                <ToolkitGroup
                  title="Strategy & discovery"
                  items={["Product strategy", "Roadmapping", "PRD authoring", "Product discovery", "Prioritisation", "Backlog management", "Agile/Scrum", "Analytics instrumentation", "ProductOps", "Stakeholder alignment"]}
                />
                <ToolkitGroup
                  title="Technical product"
                  items={["REST & GraphQL API design", "API contract scoping", "System architecture", "Internal tooling", "Design systems", "CI/CD", "Technical documentation", "Developer experience"]}
                />
                <ToolkitGroup
                  title="Fintech & regulated products"
                  items={["Payments", "KYC", "Lending", "Financial infrastructure", "Stripe", "Paystack", "Flutterwave", "PHI/compliance-aware products"]}
                />
                <ToolkitGroup
                  title="AI & blockchain"
                  items={["RAG", "LLM integration", "Agentic workflows", "MCP", "PyTorch", "Ethereum", "Solidity", "DeFi", "Decentralized applications"]}
                />
              </div>
            </section>

            {/* CLOSING / FOOTER */}
            <footer className="max-w-md pb-16 text-sm text-muted-foreground sm:pb-0">
              <p className="mb-6 text-foreground/80">
                I bring a technical engineering foundation into product management: I can frame customer and business problems, translate them into product requirements, reason about architecture and constraints with engineers, and stay close enough to implementation to drive products through delivery.
              </p>
              <p className="text-muted-foreground/60">
                Built with <Hl href="https://nextjs.org">Next.js</Hl>, <Hl href="https://tailwindcss.com">Tailwind CSS</Hl>, and <Hl href="https://www.framer.com/motion/">Framer Motion</Hl>.
              </p>
            </footer>
          </main>
        </div>
      </div>

      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
        <FluidGlass mode="lens" lensProps={{ scale: 0.25, ior: 1.15, thickness: 5, chromaticAberration: 0.1, anisotropy: 0.01 }} />
      </div>
    </div>
  )
}

/* ========== COMPONENTS ========== */

function StickyHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
      <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">{children}</h2>
    </div>
  )
}

function Hl({ href, children }: { href?: string; children: React.ReactNode }) {
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-primary transition-colors">{children}</a>
  return <span className="font-medium text-foreground">{children}</span>
}

function Tag({ children }: { children: React.ReactNode }) {
  return <li className="mr-1.5 mt-2"><div className="flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium leading-5 text-primary">{children}</div></li>
}

function ToolkitGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">{title}</h4>
      <ul className="flex flex-wrap">
        {items.map(item => <Tag key={item}>{item}</Tag>)}
      </ul>
    </div>
  )
}

function ProjectCard({ title, subtitle, role, url, description, tags, notice }: {
  title: string; subtitle: string; role: string; url?: string; description: string; tags: string[]; notice?: string
}) {
  return (
    <li className="mb-8">
      <div className="group relative pb-1 transition-all lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition lg:-inset-x-6 lg:block lg:group-hover:bg-card lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
        <div className="relative z-10">
          <h4 className="font-medium text-foreground">
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-baseline group/link hover:text-primary transition-colors">
                <span>{title}{" "}<span className="inline-block"><ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1 translate-y-px" /></span></span>
              </a>
            ) : title}
          </h4>
          <p className="text-xs text-muted-foreground">{subtitle} · {role}</p>
          <p className="mt-2 text-sm">{description}</p>
          {notice && <p className="mt-2 text-xs italic text-muted-foreground/70">{notice}</p>}
          <ul className="mt-2 flex flex-wrap">{tags.map(t => <Tag key={t}>{t}</Tag>)}</ul>
        </div>
      </div>
    </li>
  )
}

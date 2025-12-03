"use client"

import { motion } from "framer-motion"
import { Mail, Github, Linkedin, MessageCircle, ExternalLink, FileText } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import dynamic from "next/dynamic"

const FluidGlass = dynamic(() => import("@/components/fluid-glass"), { ssr: false })

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <div className="relative overflow-hidden">
        {/* FluidGlass component */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <FluidGlass
            mode="lens"
            lensProps={{
              scale: 0.25,
              ior: 1.15,
              thickness: 5,
              chromaticAberration: 0.1,
              anisotropy: 0.01,
            }}
          />
        </div>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="min-h-[80vh] flex flex-col justify-center items-center relative py-20"
        >
          <div className="max-w-3xl relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block px-4 py-2 bg-muted/50 rounded-full text-sm mb-6 border border-border/50"
            >
              Mobile Developer • Product Manager • Team Lead
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight text-balance">Murewa Ajala</h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance leading-relaxed">
              Mobile Developer & Technical Product Leader specializing in Flutter and React Native
            </p>
            <p className="text-lg text-foreground leading-relaxed max-w-3xl text-pretty mx-auto">
              I build production-ready mobile applications and lead engineering teams to deliver scalable products. With
              expertise in Flutter and React Native, I bridge technical execution with product strategy, turning complex
              requirements into elegant mobile experiences.
            </p>

            {/* Contact Links */}
            <div className="flex flex-wrap gap-3 pt-4 justify-center">
              <Button variant="outline" size="sm" asChild>
                <a href="mailto:murewatajala@gmail.com" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://wa.me/2349012995866"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://github.com/shizzleclover"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://www.linkedin.com/in/murewa-ajala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://medium.com/@murewatajala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <FileText className="h-4 w-4" />
                  Medium
                </a>
              </Button>
            </div>

            <div className="pt-4">
              <Link href="/contact">
                <Button className="gap-2">
                  Get in Touch <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/approach" className="ml-3">
                <Button variant="outline" className="gap-2 bg-transparent">
                  My Approach <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.section>
      </div>

      {/* Navigation Divider */}
      <div className="container max-w-4xl mx-auto px-6">
        <div className="border-t border-border" />
      </div>

      {/* Experience Section */}
      <motion.section
        className="container max-w-4xl mx-auto px-6 py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-sm uppercase tracking-wider text-muted-foreground mb-8">
          Experience
        </motion.h2>

        <div className="space-y-12">
          <motion.div variants={fadeInUp} className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Software Developer (Flutter)</h3>
                <p className="text-muted-foreground">Savertech Nigeria Limited · Apr 2024 - Present</p>
              </div>
            </div>
            <ul className="space-y-3 text-foreground leading-relaxed">
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Build production mobile applications using Flutter with modern state management patterns (Riverpod,
                Provider)
              </li>
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Architect and implement REST API integrations with PHP backends and Firebase cloud services for
                authentication, storage, and real-time features
              </li>
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Led authentication feature development for Cardify app, implementing secure login flows and session
                management
              </li>
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Collaborate with cross-functional teams on multiple projects, contributing to team velocity and project
                success
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              <Badge>Flutter</Badge>
              <Badge>Riverpod</Badge>
              <Badge>Firebase</Badge>
              <Badge>REST APIs</Badge>
              <Badge>PHP Backend</Badge>
              <Badge>Mobile Architecture</Badge>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Product Manager & Mobile Development Lead</h3>
                <p className="text-muted-foreground">Owltech</p>
              </div>
            </div>
            <p className="text-foreground leading-relaxed">
              Owltech is a product development company building innovative mobile and web solutions across multiple
              domains. Led product strategy and mobile development for projects including Checky (self-checkout mobile
              app) and Study Hive (education platform).
            </p>
            <ul className="space-y-3 text-foreground leading-relaxed">
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Led product direction, requirements breakdown, sprint planning, and overall project execution for mobile
                and web applications
              </li>
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Architected and developed mobile applications using React Native and Flutter, establishing code
                standards and component libraries for mobile teams
              </li>
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Coordinated cross-functional teams (mobile, backend, AI/ML) to align technical decisions, ensure smooth
                API integrations, and deliver functional prototypes under tight deadlines
              </li>
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Managed task delegation, code reviews, and quality control across mobile development team to ensure
                efficient delivery and maintainable codebases
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              <Badge>React Native</Badge>
              <Badge>Flutter</Badge>
              <Badge>Next.js</Badge>
              <Badge>Mobile Team Leadership</Badge>
              <Badge>Product Management</Badge>
            </div>
          </motion.div>

          {/* Suncoop */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Technical Product Specialist</h3>
                <p className="text-muted-foreground">Suncoop · Contract</p>
              </div>
            </div>
            <ul className="space-y-3 text-foreground leading-relaxed">
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Led 6-month strategic planning and feasibility study for renewable energy investment platform
                integrating blockchain, biogas, solar, and BNPL services
              </li>
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Owned complete vendor and contractor analysis, assessing technical feasibility and project costs to
                define initial budget and architecture
              </li>
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Developed functional prototypes to validate payment flows and uncover critical business blockers
              </li>
              <li className="pl-4 border-l-2 border-border hover:border-foreground/20 transition-colors">
                Designed and deployed full-stack internal operations platform (Next.js, Node.js, Prisma) providing first
                real-time analytics
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Projects */}
      <motion.section
        className="container max-w-4xl mx-auto px-6 py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-sm uppercase tracking-wider text-muted-foreground mb-8">
          Featured Projects
        </motion.h2>

        <div className="grid gap-8">
          <motion.div
            variants={fadeInUp}
            className="space-y-4 p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Study Hive - Education Platform</h3>
                <p className="text-sm text-muted-foreground mb-2">Next.js · Owltech Project</p>
                <a
                  href="https://studyhive-fe.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-foreground hover:text-muted-foreground transition-colors"
                >
                  View Live Site <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
            <p className="text-foreground leading-relaxed">
              Comprehensive online study platform where students access past questions, official class notes, and
              community-created content in one place. Features include Notion-style collaborative note-taking, quiz
              system built from real exam questions, request system for missing materials, and gamified reputation
              leaderboard. Led product strategy and frontend architecture, implementing role-based access (students,
              course reps, admins), content management workflows, and engagement mechanics to build an active student
              community.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge>Next.js</Badge>
              <Badge>Product Management</Badge>
              <Badge>Community Platform</Badge>
              <Badge>Gamification</Badge>
              <Badge>Frontend Lead</Badge>
            </div>
          </motion.div>

          {/* Text the Answer - Quiz App */}
          <motion.div
            variants={fadeInUp}
            className="space-y-4 p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Text the Answer - Quiz Mobile App</h3>
                <p className="text-sm text-muted-foreground mb-2">Flutter · Solo Project</p>
                <a
                  href="https://github.com/shizzleclover"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-foreground hover:text-muted-foreground transition-colors"
                >
                  View on GitHub <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
            <p className="text-foreground leading-relaxed">
              Interactive mobile quiz application featuring engaging onboarding flows, comprehensive authentication
              system with registration and password recovery, and user profile management. Built with Flutter featuring
              a modern dark-themed UI with vibrant purple accent colors, smooth animations, and intuitive navigation
              patterns. Demonstrates proficiency in Flutter state management, form validation, and mobile UI/UX best
              practices.
            </p>

            {/* Flutter App Screenshots */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="relative aspect-[9/19] rounded-lg overflow-hidden border border-border">
                <Image
                  src="/flutter-app-1.png"
                  alt="Text the Answer onboarding screen"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-[9/19] rounded-lg overflow-hidden border border-border">
                <Image
                  src="/flutter-app-2.png"
                  alt="Text the Answer registration screen"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-[9/19] rounded-lg overflow-hidden border border-border">
                <Image
                  src="/flutter-app-3.png"
                  alt="Text the Answer sign in screen"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-[9/19] rounded-lg overflow-hidden border border-border">
                <Image
                  src="/flutter-app-4.png"
                  alt="Text the Answer password reset screen"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge>Flutter</Badge>
              <Badge>Mobile Development</Badge>
              <Badge>Authentication</Badge>
              <Badge>UI/UX Design</Badge>
            </div>
          </motion.div>

          {/* Checky - Self-Checkout App */}
          <motion.div
            variants={fadeInUp}
            className="space-y-4 p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Checky - Self-Checkout Application</h3>
                <p className="text-sm text-muted-foreground mb-2">React Native · Owltech Project</p>
                <a
                  href="https://github.com/shizzleclover"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-foreground hover:text-muted-foreground transition-colors"
                >
                  View on GitHub <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
            <p className="text-foreground leading-relaxed">
              Mobile-first self-checkout application enabling customers to scan and purchase items independently using
              their smartphones. Built with React Native for cross-platform deployment, integrating barcode scanning,
              real-time inventory updates, payment processing, and digital receipt generation. Led product strategy and
              mobile development, coordinating with backend team for API integration. Streamlines retail checkout
              process, reduces wait times, and improves customer experience.
            </p>

            {/* Video embed placeholder */}
            <div className="relative aspect-video rounded-lg overflow-hidden border border-border bg-muted">
              <video controls className="w-full h-full object-contain" poster="/self-checkout-app-demo.jpg">
                <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/checky-demo-AVf6rR5XfxcBlKKQ53miXpCBgHHDBw.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge>React Native</Badge>
              <Badge>Mobile Development</Badge>
              <Badge>Payment Integration</Badge>
              <Badge>Product Management</Badge>
            </div>
          </motion.div>

          {/* Solemate - E-commerce Platform */}
          <motion.div
            variants={fadeInUp}
            className="space-y-4 p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Solemate - E-commerce Shoe Store</h3>
                <p className="text-sm text-muted-foreground mb-2">Next.js · Solo Project</p>
                <a
                  href="https://github.com/shizzleclover"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-foreground hover:text-muted-foreground transition-colors"
                >
                  View on GitHub <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
            <p className="text-foreground leading-relaxed">
              Modern e-commerce platform for shoe retail featuring responsive design, product catalog with filtering and
              search, shopping cart functionality, and brand partnerships section. Implemented with Next.js for
              server-side rendering and optimal performance, focusing on clean UI/UX patterns and mobile-first design
              principles. Demonstrates full-stack web development capabilities with attention to user experience and
              conversion optimization.
            </p>

            {/* Solemate Screenshots */}
            <div className="grid md:grid-cols-2 gap-4 pt-4">
              <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
                <Image
                  src="/images/screenshot-202025-11-13-20074143.png"
                  alt="Solemate desktop hero section"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="relative aspect-[9/16] md:aspect-video rounded-lg overflow-hidden border border-border">
                <Image
                  src="/images/screenshot-202025-11-13-20145210.png"
                  alt="Solemate mobile view"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
                <Image
                  src="/images/screenshot-202025-11-13-20140812.png"
                  alt="Solemate product catalog"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="relative aspect-[9/16] md:aspect-video rounded-lg overflow-hidden border border-border">
                <Image
                  src="/images/screenshot-202025-11-13-20142203.png"
                  alt="Solemate mobile navigation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge>Next.js</Badge>
              <Badge>E-commerce</Badge>
              <Badge>Responsive Design</Badge>
              <Badge>UI/UX</Badge>
            </div>
          </motion.div>

          {/* Finsight */}
          <motion.div
            variants={fadeInUp}
            className="space-y-4 p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Finsight - Financial Analytics Platform</h3>
                <p className="text-sm text-muted-foreground mb-2">Next.js · Team Lead & PM</p>
                <a
                  href="https://github.com/shizzleclover"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-foreground hover:text-muted-foreground transition-colors"
                >
                  View on GitHub <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
            <p className="text-foreground leading-relaxed">
              Financial analytics and insights platform providing real-time data visualization and reporting tools. Led
              frontend development and product management, coordinating with backend engineers to deliver comprehensive
              financial dashboards. Implemented responsive data visualization components, user authentication, and API
              integration for real-time financial data. Focused on performance optimization and intuitive user
              interfaces for complex financial information.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge>Next.js</Badge>
              <Badge>Frontend Lead</Badge>
              <Badge>Product Management</Badge>
              <Badge>Data Visualization</Badge>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="space-y-4 p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Chux - Flutter State Management</h3>
                <p className="text-sm text-muted-foreground mb-2">Flutter · Open Source</p>
                <a
                  href="https://github.com/shizzleclover/chux"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-foreground hover:text-muted-foreground transition-colors"
                >
                  View on GitHub <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
            <p className="text-foreground leading-relaxed">
              Custom state management package for Flutter applications, built from the ground up to provide a
              lightweight, performant alternative to existing solutions. Focuses on simplicity, type safety, and
              predictable state updates. Open-source contribution demonstrating deep understanding of Flutter internals,
              reactive programming patterns, and package development. Actively maintained and available for community
              feedback and contributions.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge>Flutter</Badge>
              <Badge>Open Source</Badge>
              <Badge>State Management</Badge>
              <Badge>Package Development</Badge>
            </div>
          </motion.div>

          {/* NDA Notice */}
          <motion.div
            variants={fadeInUp}
            className="p-6 rounded-lg border border-border bg-muted/30 hover:border-foreground/20 transition-colors"
          >
            <p className="text-sm text-muted-foreground leading-relaxed">
              <span className="font-medium text-foreground">Note on Confidential Projects:</span> Several mobile
              applications and client projects I&apos;ve developed are bound by NDAs and cannot be publicly showcased.
              These include enterprise mobile solutions, client-facing applications, and proprietary features I&apos;ve
              architected and delivered. I&apos;m happy to discuss my approach, technical decisions, and outcomes in
              confidential conversations.
            </p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="container max-w-4xl mx-auto px-6 py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-sm uppercase tracking-wider text-muted-foreground mb-8">
          Technology Stack
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Mobile Development</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Flutter</Badge>
              <Badge>React Native</Badge>
              <Badge>Dart</Badge>
              <Badge>Riverpod</Badge>
              <Badge>Provider</Badge>
              <Badge>Native APIs</Badge>
              <Badge>Mobile UI/UX</Badge>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Web Development</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Next.js</Badge>
              <Badge>React.js</Badge>
              <Badge>TypeScript</Badge>
              <Badge>JavaScript</Badge>
              <Badge>Tailwind CSS</Badge>
              <Badge>HTML/CSS</Badge>
              <Badge>Vite</Badge>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Backend</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Node.js</Badge>
              <Badge>Express</Badge>
              <Badge>Python</Badge>
              <Badge>Prisma</Badge>
              <Badge>MongoDB</Badge>
              <Badge>SQL</Badge>
              <Badge>PHP</Badge>
              <Badge>REST APIs</Badge>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Cloud & Infrastructure</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>AWS</Badge>
              <Badge>Azure</Badge>
              <Badge>Cloudflare</Badge>
              <Badge>Firebase</Badge>
              <Badge>Vercel</Badge>
              <Badge>Git/GitHub</Badge>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Product & Leadership</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Mobile Team Leadership</Badge>
              <Badge>Product Strategy</Badge>
              <Badge>Agile/Scrum</Badge>
              <Badge>Technical Roadmapping</Badge>
              <Badge>Sprint Planning</Badge>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Tools & Practices</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Postman</Badge>
              <Badge>Android Studio</Badge>
              <Badge>VS Code</Badge>
              <Badge>Notion</Badge>
              <Badge>Code Review</Badge>
              <Badge>CI/CD</Badge>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Certifications */}
      <motion.section
        className="container max-w-4xl mx-auto px-6 py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-sm uppercase tracking-wider text-muted-foreground mb-8">
          Certifications
        </motion.h2>

        <div className="space-y-6">
          <motion.div
            variants={fadeInUp}
            className="flex items-start gap-6 p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden border border-border">
              <Image
                src="/images/image.png"
                alt="Product Management Basics Certification"
                fill
                className="object-contain"
                sizes="96px"
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Product Management Basics</h3>
              <p className="text-muted-foreground">Pendo x Mind the Product</p>
              <p className="text-sm text-foreground leading-relaxed">
                Certified in core product management principles including user research, product strategy, roadmap
                planning, and metrics-driven decision making. Demonstrates formal training in product thinking and
                customer-centric development practices.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Education & Community */}
      <motion.section
        className="container max-w-4xl mx-auto px-6 py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-sm uppercase tracking-wider text-muted-foreground mb-8">
          Education & Community
        </motion.h2>

        <div className="space-y-8">
          <motion.div variants={fadeInUp} className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">B.Sc. Computer Science</h3>
            <p className="text-muted-foreground">Babcock University · Expected July 2026</p>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">Community Involvement</h3>
            <ul className="space-y-3 text-foreground leading-relaxed">
              <li className="pl-4 border-l-2 border-border">Google Developer Student Club (GDSC) Member</li>
              <li className="pl-4 border-l-2 border-border">Google Developers Group (GDG) Ibadan Chapter Member</li>
              <li className="pl-4 border-l-2 border-border">Internet Society (ISOC) Member</li>
              <li className="pl-4 border-l-2 border-border">Peer Mentor - Programming & Calculus Support</li>
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">Teaching Experience</h3>
            <ul className="space-y-3 text-foreground leading-relaxed">
              <li className="pl-4 border-l-2 border-border">
                Tutor, Larvae Coding Academy - Led students in fundamental programming concepts
              </li>
              <li className="pl-4 border-l-2 border-border">
                Google Christmas Coding Camp Volunteer - Mentored students in computer basics and Scratch
              </li>
              <li className="pl-4 border-l-2 border-border">
                Private Tutor - Taught Python, Scratch, and internet safety practices
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="container max-w-4xl mx-auto px-6 py-16 border-t border-border"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <p className="text-foreground font-medium">Murewa Ajala</p>
            <p className="text-sm text-muted-foreground">Mobile Developer & Technical Product Leader</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:murewatajala@gmail.com" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://wa.me/2349012995866" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <MessageCircle className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/shizzleclover" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://www.linkedin.com/in/murewa-ajala"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://medium.com/@murewatajala" target="_blank" rel="noopener noreferrer" aria-label="Medium">
                <FileText className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </motion.footer>
    </main>
  )
}

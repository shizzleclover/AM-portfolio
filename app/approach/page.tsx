"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Code2, Users, Zap, Target, Rocket, Shield } from "lucide-react"
import Link from "next/link"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function ApproachPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="container max-w-4xl mx-auto px-6 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </div>

      {/* Hero */}
      <motion.section
        className="container max-w-4xl mx-auto px-6 py-12"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <motion.div className="space-y-6" variants={fadeInUp}>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">My Approach</h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            How I build products, lead teams, and deliver value
          </p>
        </motion.div>
      </motion.section>

      <div className="container max-w-4xl mx-auto px-6">
        <div className="border-t border-border" />
      </div>

      {/* Development Philosophy */}
      <motion.section
        className="container max-w-4xl mx-auto px-6 py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-sm uppercase tracking-wider text-muted-foreground mb-8">
          Development Philosophy
        </motion.h2>

        <div className="space-y-8">
          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent">
                <Code2 className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Mobile-First, Cross-Platform Mindset</h3>
                <p className="text-foreground leading-relaxed">
                  I specialize in building mobile applications with Flutter and React Native, prioritizing performance,
                  user experience, and code reusability. Every project starts with mobile constraints in mind, ensuring
                  apps are fast, responsive, and accessible across devices. I focus on creating native-feeling
                  experiences while leveraging cross-platform frameworks to maximize efficiency and reduce time to
                  market.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent">
                <Target className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Product-Driven Engineering</h3>
                <p className="text-foreground leading-relaxed">
                  I don't just write code, I solve business problems. Before starting development, I deeply understand
                  user needs, market requirements, and business constraints. This means asking hard questions about
                  feasibility, prioritizing features that deliver real value, and avoiding over-engineering. Every line
                  of code serves a clear product goal, and every feature is validated against user impact.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent">
                <Zap className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Speed Without Compromise</h3>
                <p className="text-foreground leading-relaxed">
                  Startups need velocity. I balance rapid prototyping with sustainable architecture, building MVPs that
                  can scale. This means choosing the right tools for the job, writing clean modular code that's easy to
                  iterate on, and automating repetitive tasks. I deliver working prototypes fast, then refine based on
                  real user feedback rather than assumptions.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent">
                <Shield className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Clean Architecture & Best Practices</h3>
                <p className="text-foreground leading-relaxed">
                  I follow industry-standard patterns like Clean Architecture, SOLID principles, and proper state
                  management (Riverpod, Provider, Redux). Code is written with maintainability in mind using clear
                  naming conventions, comprehensive documentation, and thorough testing. I believe in code that future
                  developers including future me can easily understand and extend.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Team Leadership Approach */}
      <motion.section
        className="container max-w-4xl mx-auto px-6 py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-sm uppercase tracking-wider text-muted-foreground mb-8">
          Team Leadership Approach
        </motion.h2>

        <div className="space-y-8">
          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent">
                <Users className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Servant Leadership & Empowerment</h3>
                <p className="text-foreground leading-relaxed">
                  I lead by removing blockers, not micromanaging. My role is to set clear direction, provide context,
                  then trust the team to execute. I create psychological safety where questions are encouraged, mistakes
                  are learning opportunities, and everyone feels ownership over their work. Daily standups, clear PRDs,
                  and open communication channels keep everyone aligned without overwhelming them with meetings.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent">
                <Target className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Coordination Across Disciplines</h3>
                <p className="text-foreground leading-relaxed">
                  Modern products require mobile developers, backend engineers, designers, and sometimes AI/ML
                  specialists working in harmony. I facilitate this coordination by creating shared understanding
                  through clear documentation, API contracts, design systems, and consistent sprint planning. I
                  translate technical constraints into product decisions and business goals into engineering tasks.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent">
                <Rocket className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Agile Execution with Flexibility</h3>
                <p className="text-foreground leading-relaxed">
                  I use agile methodologies sprint planning, backlog grooming, retrospectives but adapt them to team
                  size and context. For small teams, lightweight processes work better than rigid frameworks. I
                  prioritize ruthlessly, focusing on high-impact features and deferring nice-to-haves. Regular demos and
                  user testing keep the team grounded in real feedback rather than internal assumptions.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-accent">
                <Code2 className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Leading Mobile Development Teams</h3>
                <p className="text-foreground leading-relaxed">
                  I have hands-on experience leading mobile development teams working with Flutter and React Native. I
                  establish coding standards, review pull requests with constructive feedback, and mentor junior
                  developers on mobile-specific patterns like state management, navigation, and platform integrations. I
                  ensure consistent UI/UX across platforms while optimizing for each platform's unique strengths and
                  constraints.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Value Proposition */}
      <motion.section
        className="container max-w-4xl mx-auto px-6 py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.h2 variants={fadeInUp} className="text-sm uppercase tracking-wider text-muted-foreground mb-8">
          What You Get When You Hire Me
        </motion.h2>

        <div className="space-y-6">
          <motion.div
            variants={fadeInUp}
            className="p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <h3 className="text-lg font-semibold text-foreground mb-3">A Mobile-First Technical Product Leader</h3>
            <p className="text-foreground leading-relaxed">
              You're not just getting a mobile developer you're getting someone who understands both the technical stack
              (Flutter, React Native, native integrations) and the product strategy needed to build successful mobile
              applications. I can architect your mobile app, write production code, and guide product decisions that
              align engineering with business goals.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <h3 className="text-lg font-semibold text-foreground mb-3">Startup-Ready Mindset</h3>
            <p className="text-foreground leading-relaxed">
              I thrive in environments with ambiguity, limited resources, and rapid iteration. I can work autonomously,
              make pragmatic technical decisions, and adapt quickly when priorities shift. I've led projects from
              concept to production in fast-paced startup environments where every sprint counts and every feature needs
              to justify its existence.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <h3 className="text-lg font-semibold text-foreground mb-3">Cross-Functional Collaboration</h3>
            <p className="text-foreground leading-relaxed">
              I bridge the gap between mobile, backend, design, and business stakeholders. I can integrate with REST
              APIs, work with AI/ML teams to embed models into mobile apps, coordinate with designers to implement
              pixel-perfect UIs, and translate business requirements into technical specifications. I ensure everyone
              stays aligned without constant meetings.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <h3 className="text-lg font-semibold text-foreground mb-3">Team Building & Mentorship</h3>
            <p className="text-foreground leading-relaxed">
              If you're scaling, I can help build and lead your mobile development team. I've led teams of 3-10
              engineers, established coding standards, conducted code reviews, and mentored junior developers. I create
              a culture of ownership, continuous learning, and high-quality delivery while maintaining team morale and
              psychological safety.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <h3 className="text-lg font-semibold text-foreground mb-3">Proven Delivery Under Constraints</h3>
            <p className="text-foreground leading-relaxed">
              From leading hackathon teams to shipping enterprise features, I've delivered functional prototypes and
              production apps under tight deadlines. I know when to take shortcuts that won't come back to haunt you,
              and when to invest in infrastructure that will save time later. I balance speed with sustainability,
              shipping working software that can evolve.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
          >
            <h3 className="text-lg font-semibold text-foreground mb-3">Confidentiality & Professionalism</h3>
            <p className="text-foreground leading-relaxed">
              I understand and respect NDAs, having worked on multiple confidential enterprise projects. I maintain
              strict confidentiality, never disclosing proprietary information or client details without explicit
              permission. You can trust me with sensitive codebases, business logic, and strategic product decisions.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        className="container max-w-4xl mx-auto px-6 py-16"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="p-8 rounded-lg bg-accent border border-border text-center space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Ready to Work Together?</h2>
          <p className="text-foreground leading-relaxed max-w-2xl mx-auto">
            Whether you need a mobile developer to build your MVP, a technical product manager to define your roadmap,
            or a team lead to scale your engineering organization, let's discuss how I can help your project succeed.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href="mailto:murewatajala@gmail.com"
              className="px-6 py-3 rounded-lg bg-foreground text-background hover:opacity-90 transition-opacity font-medium"
            >
              Get in Touch
            </a>
            <Link
              href="/"
              className="px-6 py-3 rounded-lg border border-border hover:border-foreground/40 transition-colors font-medium"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Footer Spacer */}
      <div className="h-16" />
    </div>
  )
}

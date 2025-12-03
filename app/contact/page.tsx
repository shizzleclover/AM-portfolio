"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Mail, MessageCircle, Github, Linkedin, FileText, ArrowLeft, Copy, Check } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ContactPage() {
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const contactCards = [
    {
      icon: Mail,
      label: "Email",
      value: "murewatajala@gmail.com",
      href: "mailto:murewatajala@gmail.com",
      description: "For project inquiries and collaboration",
      copyable: true,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+234 901 299 5866",
      href: "https://wa.me/2349012995866",
      description: "Quick responses for urgent matters",
      copyable: true,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "@shizzleclover",
      href: "https://github.com/shizzleclover",
      description: "Check out my open-source work",
      copyable: false,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Murewa Ajala",
      href: "https://www.linkedin.com/in/murewa-ajala",
      description: "Connect professionally",
      copyable: false,
    },
    {
      icon: FileText,
      label: "Medium",
      value: "@murewatajala",
      href: "https://medium.com/@murewatajala",
      description: "Read my technical articles",
      copyable: false,
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Link href="/">
            <Button variant="ghost" className="gap-2 mb-8">
              <ArrowLeft className="h-4 w-4" />
              Back to Portfolio
            </Button>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Let's Build Something Great
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            I'm always open to discussing mobile development projects, product leadership opportunities, or just
            connecting with fellow builders. Reach out through any channel below.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {contactCards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="group relative"
            >
              <div className="h-full p-6 border border-border rounded-lg bg-card hover:bg-accent/5 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <card.icon className="h-6 w-6 text-foreground" />
                  </div>
                  {card.copyable && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => copyToClipboard(card.value, card.label)}
                    >
                      {copiedField === card.label ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  )}
                </div>

                <div className="mb-3">
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">{card.label}</h3>
                  <a
                    href={card.href}
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-lg font-semibold text-foreground hover:text-foreground/80 transition-colors block"
                  >
                    {card.value}
                  </a>
                </div>

                <p className="text-sm text-muted-foreground">{card.description}</p>

                {/* Decorative corner accent */}
                <div className="absolute bottom-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-l from-border to-transparent" />
                  <div className="absolute bottom-0 right-0 w-0.5 h-full bg-gradient-to-t from-border to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Availability Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center p-8 border border-border rounded-lg bg-card"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-foreground">Available for Opportunities</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto text-pretty">
            Currently accepting contract work, freelance projects, and full-time opportunities in mobile development and
            technical product management. Response time: typically within 24 hours.
          </p>
        </motion.div>
      </div>
    </main>
  )
}

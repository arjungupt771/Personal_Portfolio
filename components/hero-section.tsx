"use client"

import { motion } from "framer-motion"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MagneticButton } from "@/components/magnetic-button"
import { InteractiveTerminal } from "@/components/interactive-terminal"

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950" />
      <div className="absolute inset-0 bg-slate-50/30 dark:bg-black/20" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 w-[420px] h-[420px] bg-pink-200/30 dark:bg-indigo-800/30 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center py-28">
          {/* Left side */}
          <div className="space-y-8">
            <motion.h1
              className="text-6xl md:text-7xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 bg-clip-text text-transparent drop-shadow-sm"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Arjun Gupta
            </motion.h1>

            <motion.p
              className="text-2xl font-medium text-slate-700 dark:text-slate-200"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              AI Engineer | Software Developer
            </motion.p>

            <motion.p
              className="text-lg leading-relaxed max-w-xl text-gray-600 dark:text-gray-300"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Building AI-powered products and scalable web applications
              with clean architecture and thoughtful user experience.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
            >
              <MagneticButton>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-indigo-600 text-white font-semibold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition duration-300 hover:-translate-y-0.5"
                  onClick={() => scrollToSection("projects")}
                >
                  View Projects
                </Button>
              </MagneticButton>

              <MagneticButton>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 px-8 py-4 rounded-xl shadow-sm hover:shadow-md transition duration-300 hover:-translate-y-0.5"
                  onClick={() => scrollToSection("contact")}
                >
                  Contact Me
                </Button>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right side: terminal */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <InteractiveTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

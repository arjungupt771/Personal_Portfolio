"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const footerLinks = {
  Navigation: [
    { name: "Home", href: "#hero" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  Social: [
    { name: "GitHub", href: "https://github.com/arjungupt771", icon: Github },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/arjun-gupta-7175ab252/", icon: Linkedin },
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Email", href: "mailto:arjungupta00704@gmail.com", icon: Mail },
  ],
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="relative py-24 px-4 bg-gradient-to-br from-amber-50 via-slate-100 to-slate-200 dark:from-slate-950 dark:to-slate-900">
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
      <div className="relative">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            className="rounded-3xl bg-white/90 dark:bg-slate-900/70 backdrop-blur-md border border-white/20 dark:border-slate-700/50 shadow-2xl p-12 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-4 max-w-xl">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Ready to collaborate on something exciting?
              </h2>
              <p className="text-gray-700 dark:text-slate-300 leading-relaxed">
                Whether you need a full-stack application, a polished landing page, or an end-to-end product, I’d love to help bring it to life.
              </p>
            </div>
            <Button
              size="lg"
              className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-indigo-600 text-white font-semibold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-0.5"
              onClick={scrollToContact}
            >
              Contact Me
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Portfolio</h3>
            <p className="text-gray-700 leading-relaxed">
              Crafting exceptional digital experiences through innovative design and robust engineering.
            </p>
          </motion.div>

          {/* Quick links */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-gray-900">Quick Links</h4>
            <div className="flex flex-wrap gap-3">
              {footerLinks.Navigation.map((link) => (
                <Button
                  key={link.name}
                  asChild
                  size="sm"
                  variant="outline"
                  className="min-w-[112px] justify-center bg-white border border-gray-300 text-gray-600 shadow-sm hover:bg-indigo-50 hover:border-indigo-500"
                >
                  <a href={link.href}>{link.name}</a>
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-gray-900">Connect</h4>
            <div className="flex items-center gap-4">
              {footerLinks.Social.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-white text-gray-600 shadow-sm border border-gray-200 transition hover:bg-indigo-500 hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </a>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="pt-12 border-t border-gray-300 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-sm text-gray-600 text-center md:text-left leading-relaxed">
            © {new Date().getFullYear()} All rights reserved. Built with{" "}
            <Heart className="inline h-4 w-4 text-accent" /> using Next.js & Framer Motion
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
      </div>
    </footer>
  )}

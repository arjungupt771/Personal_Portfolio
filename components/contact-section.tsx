"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MapPin, Phone, Send, CheckCircle2, Github, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSuccess(true)

    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    })

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSuccess(false)
      ;(e.target as HTMLFormElement).reset()
    }, 3000)
  }

  return (
    <section id="contact" className="py-32 px-4 relative overflow-hidden">
      {/* Enhanced background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 pointer-events-none" />

      <div className="container mx-auto relative z-10">
        {/* Enhanced section header */}
        <motion.div
          className="text-center mb-20 space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tight text-balance bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
            {"Let's"} Work Together
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance font-medium leading-relaxed">
            Have a project in mind? {"I'd"} love to hear about it. Send me a message and {"I'll"} respond as soon as
            possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">Get in Touch</h3>
              <p className="text-muted-foreground leading-relaxed">
                {"I'm"} currently available for freelance work and open to discussing new projects, creative ideas, or
                opportunities to be part of your vision.
              </p>

              <div className="space-y-6">
                <Card className="p-6 border-0 shadow-premium-light dark:shadow-premium-dark hover-lift rounded-2xl bg-card/50 backdrop-blur-sm">
                  <div className="flex items-center gap-6">
                    <div className="p-4 rounded-2xl bg-accent/10 shadow-premium-light">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium mb-1">Email</p>
                      <a href="mailto:arjungupta00704@gmail.com" className="font-semibold text-lg hover:text-accent transition-colors duration-300">
                        arjungupta00704@gmail.com
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-0 shadow-premium-light dark:shadow-premium-dark hover-lift rounded-2xl bg-card/50 backdrop-blur-sm">
                  <div className="flex items-center gap-6">
                    <div className="p-4 rounded-2xl bg-accent/10 shadow-premium-light">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium mb-1">Location</p>
                      <p className="font-semibold text-lg">Noida, Uttar Pradesh, India</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Availability status */}
            <Card className="p-6 border-accent/50 bg-accent/5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Currently Available</h4>
                  <p className="text-sm text-muted-foreground">
                    {"I'm"} available for freelance projects and consulting opportunities
                  </p>
                </div>
              </div>
            </Card>

            {/* Social links */}
            <div>
              <h4 className="font-semibold mb-4">Connect with me</h4>
              <div className="flex items-center gap-3">
                <Button asChild variant="outline" size="icon" className="hover:border-accent/50 transition-colors bg-transparent">
                  <a href="https://github.com/arjungupt771" target="_blank" rel="noreferrer">
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                  </a>
                </Button>
                <Button asChild variant="outline" size="icon" className="hover:border-accent/50 transition-colors bg-transparent">
                  <a href="https://linkedin.com/in/arjun-gupta-7175ab252" target="_blank" rel="noreferrer">
                    <Linkedin className="h-5 w-5" />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 border-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Your name" required disabled={isSuccess} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    required
                    disabled={isSuccess}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" placeholder="What is this about?" required disabled={isSuccess} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project..."
                    rows={6}
                    required
                    disabled={isSuccess}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full group" disabled={isSubmitting || isSuccess}>
                  {isSubmitting ? (
                    <>
                      <span className="animate-pulse">Sending...</span>
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

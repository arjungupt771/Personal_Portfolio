"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Award, Download, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const timeline = [
  {
    year: "2025",
    title: "Software Developer Intern",
    company: "Team Computers Private Limited",
    description: "Developed a System analysis chatbot for analyzing the systems and extracting all the information regarding the softwares and hardware used in the system. The chatbot was built using Python and integrated with a web interface for easy access.",
  },

]

const interests = ["Photography", "Open Source", "UI Design", "Travel", "Blogging", "Music"]

export function AboutSection() {
  return (
    <section id="about" className="py-32 px-4 relative overflow-hidden">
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
            About Me
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance font-medium leading-relaxed">
            Passionate developer with a love for creating meaningful digital experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Profile info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-10 border-0 shadow-premium-light dark:shadow-premium-dark rounded-2xl bg-card/50 backdrop-blur-sm">
              <div className="aspect-square w-56 h-56 mx-auto mb-8 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center overflow-hidden shadow-premium">
                <img src="/professional-developer-portrait.jpg" alt="Profile" className="w-full h-full object-cover" />
              </div>

              <div className="space-y-6 text-center">
                <div>
                  <h3 className="text-3xl font-black mb-2">Arjun Gupta</h3>
                  <p className="text-xl text-muted-foreground font-medium">Creative Developer</p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span className="font-medium">Noida, Uttar Pradesh, India</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent/10">
                    <Briefcase className="h-4 w-4 text-accent" />
                    <span className="font-medium">Fresher</span>
                  </div>
                </div>

                <Button className="w-full btn-gradient text-white font-semibold px-8 py-4 rounded-xl shadow-premium hover:shadow-premium-dark transition-all duration-300 hover:scale-105" size="lg" asChild>
                  <a href="/resume.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </Card>

            {/* Enhanced interests */}
            <Card className="p-8 border-0 shadow-premium-light dark:shadow-premium-dark rounded-2xl bg-card/50 backdrop-blur-sm">
              <h4 className="font-bold text-xl mb-6 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Award className="h-5 w-5 text-accent" />
                </div>
                Interests & Hobbies
              </h4>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest) => (
                  <Badge key={interest} variant="secondary" className="text-sm px-4 py-2 rounded-xl bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors duration-300">
                    {interest}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Bio and timeline */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-10 border-0 shadow-premium-light dark:shadow-premium-dark rounded-2xl bg-card/60 backdrop-blur-xl">
              <div className="prose prose-neutral dark:prose-invert max-w-none text-foreground dark:text-white">
                <p className="text-lg leading-relaxed">
                  {
                    "I'm a passionate developer who loves crafting exceptional digital experiences. With a background in both design and engineering, I bring a unique perspective to every project."
                  }
                </p>
                <p className="text-lg leading-relaxed">
                  I am a final-year bachelor's student passionate about software development and building impactful technology solutions.
                  Through academic projects and self-learning, I have gained hands-on experience with modern tools and frameworks, 
                  focusing on writing clean, maintainable code and creating user-friendly applications.
                </p>
                <p className="text-lg leading-relaxed">
                  When {"I'm"} not coding, you can find me exploring new locations, contributing to open source, or
                  capturing moments through my camera lens.
                </p>
              </div>

              {/* Timeline */}
              <div className="mt-12">
                <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                  <Calendar className="h-6 w-6 text-accent" />
                  Professional Journey
                </h3>
                <div className="space-y-6">
                  {timeline.map((item, index) => (
                    <motion.div
                      key={index}
                      className="relative pl-8 border-l-2 border-border pb-6 last:pb-0"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background" />
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">{item.year}</div>
                        <h4 className="text-lg font-semibold">{item.title}</h4>
                        <p className="text-sm font-medium text-accent">{item.company}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

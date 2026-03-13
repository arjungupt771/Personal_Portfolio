"use client"

import { motion } from "framer-motion"
import {
  Atom,
  Box,
  Code2,
  Cloud,
  Coffee,
  Database,
  GitBranch,
  Layers,
  CloudLightning,
  Palette,
  Server,
  Shield,
  Smartphone,
  Users,
  MessageSquare,
  Award,
  Rocket,
} from "lucide-react"
import { Card } from "@/components/ui/card"

const skillCategories = [
  {
    title: "Languages & Tools",
    icon: Code2,
    skills: [
      { name: "Java", level: "Intermediate" },
      { name: "Python", level: "Intermediate" },
      { name: "MySQL", level: "Intermediate" },
      { name: "Docker", level: "Familiar" },
      { name: "Tableau", level: "Familiar" },
    ],
  },
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      { name: "JavaScript", level: "Advanced" },
      { name: "React", level: "Advanced" },
      { name: "Tailwind CSS", level: "Intermediate" },
      { name: "Framer Motion", level: "Intermediate" },
    ],
  },
  {
    title: "Backend Development",
    icon: Database,
    skills: [
      { name: "Node.js / Express", level: "Intermediate" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "FastAPI", level: "Intermediate" },
      { name: "REST", level: "Intermediate" },
      { name: "Authentication", level: "Intermediate" },
      { name: "RBAC", level: "Intermediate" },
    ],
  },
  {
    title: "Design & UX",
    icon: Palette,
    skills: [
      { name: "Responsive Design", level: "Advanced" },
      { name: "Accessibility", level: "Intermediate" },
    ],
  },
  {
    title: "Mobile & Cloud",
    icon: Smartphone,
    skills: [
      { name: "AWS / Vercel", level: "Intermediate" },
      { name: "Docker", level: "Familiar" },
    ],
  },
]

const skillIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Java: Coffee,
  Python: CloudLightning,
  JavaScript: Code2,
  React: Atom,
  Docker: Box,
  MongoDB: Database,
  "Node.js": Server,
  AWS: Cloud,
  Vercel: Rocket,
  REST: Shield,
  "Framer Motion": Rocket,
  MySQL: Database,
  "Tailwind CSS": Layers,
  //Docker: Box,
}

function getSkillIcon(name: string) {
  // Match the first keyword in the skill name
  const key = Object.keys(skillIconMap).find((key) => name.toLowerCase().includes(key.toLowerCase()))
  return key ? skillIconMap[key] : Code2
}

function getProgressWidth(level: string): number {
  switch (level) {
    case "Advanced":
      return 90
    case "Intermediate":
      return 70
    case "Familiar":
      return 50
    default:
      return 0
  }
}

// animated, gradient progress bar for skills
function SkillProgress({ level }: { level: string }) {
  const width = getProgressWidth(level)
  return (
    <div className="relative h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700 mt-1 overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${width}%` }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </div>
  )
}

const tools = [
  { name: "Git", icon: GitBranch },
  { name: "VS Code", icon: Code2 },
  { name: "Vercel", icon: Rocket },
  { name: "Docker", icon: Database },
]

const softSkills = [
  { name: "Team Collaboration", icon: Users },
  { name: "Communication", icon: MessageSquare },
  { name: "Problem Solving", icon: Award },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-32 px-4 relative overflow-hidden">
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
            Skills & Expertise
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance font-medium leading-relaxed">
            A comprehensive toolkit built through years of hands-on experience
          </p>
        </motion.div>

        {/* Enhanced skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <Card className="p-8 h-full border-0 shadow-premium-light dark:shadow-premium-dark hover-lift rounded-2xl bg-card/50 backdrop-blur-sm">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 rounded-2xl bg-accent/10 shadow-premium-light">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold">{category.title}</h3>
                  </div>

                  <div className="space-y-6">
                    {category.skills.map((skill) => {
                      const Icon = getSkillIcon(skill.name)
                      return (
                        <div key={skill.name} className="space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center space-x-2">
                              <Icon className="h-5 w-5 text-accent" />
                              <span className="font-semibold text-foreground">{skill.name}</span>
                            </div>
                            <span className="text-muted-foreground font-medium">{skill.level}</span>
                          </div>
                          <SkillProgress level={skill.level} />
                        </div>
                      )
                    })}
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Enhanced tools section */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12">Tools & Technologies</h3>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {tools.map((tool, index) => {
              const Icon = tool.icon
              return (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="group"
                >
                  <Card className="p-6 border-0 shadow-premium-light dark:shadow-premium-dark hover-lift rounded-2xl bg-card/50 backdrop-blur-sm cursor-pointer transition-all duration-300">
                    <div className="flex flex-col items-center gap-4">
                      <div className="p-4 rounded-2xl bg-accent/10 group-hover:bg-accent/20 transition-colors duration-300">
                        <Icon className="h-8 w-8 text-accent" />
                      </div>
                      <span className="font-semibold text-center">{tool.name}</span>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Enhanced soft skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12">Soft Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {softSkills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <Card className="p-8 text-center border-0 shadow-premium-light dark:shadow-premium-dark hover-lift rounded-2xl bg-card/50 backdrop-blur-sm transition-all duration-300">
                    <div className="p-4 rounded-2xl bg-accent/10 group-hover:bg-accent/20 transition-colors duration-300 mx-auto w-fit mb-4">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>
                    <p className="font-bold text-lg">{skill.name}</p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

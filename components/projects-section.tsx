"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ExternalLink, Github, Coffee, CloudLightning, Code2, Atom, Box, Database, Server, Cloud, Rocket, Shield, Layers, Zap, Cpu, Globe, CreditCard, BarChart, Hash } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const categories = ["All", "Web", "AI/ML"]

const techIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Java: Coffee,
  Python: CloudLightning,
  React: Atom,
  Docker: Box,
  MySQL: Database,
  FastAPI: Zap,
  Node: Server,
  "Node.js": Server,
  PostgreSQL: Database,
  Stripe: CreditCard,
  Gemini: Cpu,
  BigInt: Hash,
  Performance: Zap,
  "System-Tools": Globe,
  Dashboards: BarChart,
}

function getTechIcon(tag: string) {
  return techIconMap[tag] || Code2
}

const projects = [
  {
    id: 101,
    title: "Big Integer",
    description: "High-performance Big Integer library for large-scale computations in cryptocurrency and space science.",
    features: [
      "Accurate arithmetic operations beyond native data types",
      "Optimized for performance-critical applications",
      "Seamless integration with existing systems"
    ],
    image: "/big-int.jpeg",
    category: "AI/ML",
    categoryBadge: "AI Project",
    tags: ["Java", "BigInt", "Performance"],
    demoUrl: "#",
    githubUrl: "https://github.com/arjungupt771/bigInt_Calculator",
    featured: false,
  },
  {
    id: 102,
    title: "System Analysis Chatbot",
    description: "Intelligent chatbot providing comprehensive system insights and application listings.",
    features: [
      "Real-time system analysis and monitoring",
      "Dynamic application inventory",
      "Enhanced user accessibility and insights"
    ],
    image: "/sophos-ai.jpeg",
    category: "Web",
    categoryBadge: "AI Project",
    tags: ["Python", "FastAPI", "System-Tools"],
    demoUrl: "#",
    githubUrl: "https://github.com/arjungupt771/System_Analysis_Chatbot",
    featured: false,
  },
  {
    id: 103,
    title: "Mercurio",
    description: "Centralized finance dashboard for income/expense tracking with multi-source integration.",
    features: [
      "Unified financial data visualization",
      "Multi-source integration capabilities",
      "Real-time expense and income monitoring"
    ],
    image: "/mercurio.jpeg",
    category: "Web",
    categoryBadge: "Full Stack",
    tags: ["React", "Dashboards", "MySQL"],
    demoUrl: "#",
    githubUrl: "https://github.com/arjungupt771/Mercurio",
    featured: false,
  },
  {
    id: 104,
    title: "AI Powered Code Enhancer",
    description: "AI-driven platform for bug detection, code optimization, and automated fixes.",
    features: [
      "Advanced bug and code smell detection",
      "LLM-powered code optimization",
      "Automated fix generation with Gemini API"
    ],
    image: "/genai-code.jpeg",
    category: "AI/ML",
    categoryBadge: "AI Project",
    tags: ["React", "FastAPI", "Gemini", "Docker"],
    demoUrl: "#",
    githubUrl: "https://github.com/arjungupt771/AI_Code_Enhancer",
    featured: false,
  },
  {
    id: 1,
    title: "Multi Tenant Saas",
    description: "Scalable backend system for multi-tenant SaaS with robust isolation and integrations.",
    features: [
      "Complete tenant isolation architecture",
      "Scalable and secure multi-tenant design",
      "Third-party service integrations"
    ],
    image: "/multi-tenant.jpeg",
    category: "Web",
    categoryBadge: "SaaS",
    tags: ["React", "Node.js", , "Stripe"],
    demoUrl: "#",
    githubUrl: "https://github.com/arjungupt771/Multi_Tenant_Backend",
    featured: false,
  },
  // {
  //   id: 2,
  //   title: "AI Content Generator",
  //   description: "An AI-powered tool that generates high-quality content using advanced language models",
  //   image: "/ai-content-generation-interface.jpg",
  //   category: "AI/ML",
  //   tags: ["Python", "TensorFlow", "React", "FastAPI"],
  //   demoUrl: "#",
  //   githubUrl: "#",
  // },
  // {
  //   id: 4,
  //   title: "Design System Library",
  //   description: "A comprehensive design system with reusable components and detailed documentation",
  //   image: "/design-system-components.png",
  //   category: "Design",
  //   tags: ["Figma", "Storybook", "React", "CSS"],
  //   demoUrl: "#",
  //   githubUrl: "#",
  // },
  // {
  //   id: 5,
  //   title: "Real-time Analytics Dashboard",
  //   description: "Interactive dashboard for visualizing complex data with real-time updates and insights",
  //   image: "/analytics-dashboard.png",
  //   category: "Web",
  //   tags: ["Next.js", "D3.js", "WebSocket", "Redis"],
  //   demoUrl: "#",
  //   githubUrl: "#",
  // },
]

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProjects =
    selectedCategory === "All" ? projects : projects.filter((project) => project.category === selectedCategory)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <section id="projects" className="py-32 px-4 relative overflow-hidden">
      {/* Enhanced background with gradient */}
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
            Featured Projects
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance font-medium leading-relaxed">
            A selection of my recent work showcasing innovative solutions and creative approaches
          </p>
        </motion.div>

        {/* Enhanced category filter */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "btn-gradient text-white shadow-premium hover:shadow-premium-dark"
                  : "border-2 border-gray-300/50 dark:border-gray-600/50 hover:border-accent hover:bg-accent/5 hover:shadow-premium-light"
              }`}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <Card
                className="overflow-hidden border-0 shadow-premium-light dark:shadow-premium-dark hover-lift rounded-2xl bg-card/50 backdrop-blur-sm h-full flex flex-col transition-transform duration-300"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                {/* Project image */}
                <div className="relative aspect-video overflow-hidden bg-muted rounded-t-2xl">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <Badge className="absolute top-3 left-3 bg-accent/90 text-accent-foreground text-xs">
                    {project.categoryBadge}
                  </Badge>
                </div>

                {/* Project details */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">
                    {project.description}
                  </p>
                  <ul className="space-y-1 mb-4">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-xs text-muted-foreground">
                        <div className="w-1 h-1 bg-accent rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => {
                      const Icon = getTechIcon(tag!)
                      return (
                        <div key={tag} className="flex items-center gap-1 bg-accent/10 rounded-full px-3 py-1">
                          <Icon className="h-4 w-4 text-accent" />
                          <span className="text-xs font-medium">{tag}</span>
                        </div>
                      )
                    })}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="btn-gradient flex-1" asChild>
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Demo
                      </a>
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-3 w-3 mr-1" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Enhanced view more button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button
            variant="outline"
            size="lg"
            className="px-8 py-4 rounded-xl border-2 border-gray-300/50 dark:border-gray-600/50 hover:border-accent hover:bg-accent/5 font-semibold shadow-premium-light hover:shadow-premium transition-all duration-300 hover:scale-105"
            asChild
          >
            <a href="https://github.com/arjungupt771" target="_blank" rel="noopener noreferrer">
              View All Projects
              <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

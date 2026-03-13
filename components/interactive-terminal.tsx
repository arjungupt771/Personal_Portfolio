"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"

const COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "help - list commands",
    "about - about me",
    "skills - my skills",
    "projects - featured projects",
    "contact - contact info",
  ],
  about: [
    "Hi, I'm Arjun Gupta, a Creative Developer specializing in full-stack and AI-powered applications.",
  ],
  skills: [
    "JavaScript, React, Node.js, Python, AI/ML, Tailwind CSS",
  ],
  projects: ["Check out the projects section below for detailed case studies."],
  contact: [
    "Email: arjungupta00704@gmail.com",
    "Location: Noida, Uttar Pradesh, India",
  ],
}

export function InteractiveTerminal() {
  const [lines, setLines] = useState<string[]>([
    'Welcome to my terminal. Type "help" to see commands.',
  ])
  const [input, setInput] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const handleCommand = (cmd: string) => {
    const lc = cmd.toLowerCase().trim()
    if (lc in COMMANDS) {
      setLines((prev) => [...prev, `> ${cmd}`, ...COMMANDS[lc]])
    } else if (lc) {
      setLines((prev) => [...prev, `> ${cmd}`, `Command not found: ${cmd}`])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleCommand(input)
    setInput("")
  }

  useEffect(() => {
    inputRef.current?.focus()
  }, [lines])

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl bg-gray-900/90 dark:bg-gray-950/90 shadow-2xl ring-1 ring-white/10 overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 bg-black/20 border-b border-white/10">
          <span className="h-3 w-3 rounded-full bg-red-400/90" />
          <span className="h-3 w-3 rounded-full bg-amber-400/90" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
          <span className="ml-auto text-[11px] font-medium text-white/60 uppercase tracking-wide">
            terminal
          </span>
        </div>

        <div className="p-4 font-mono text-sm text-white">
          {lines.map((line, idx) => (
            <p key={idx} className="leading-tight whitespace-pre-wrap">
              {line}
            </p>
          ))}

          <form onSubmit={handleSubmit} className="mt-3 flex items-center">
            <span className="text-emerald-300">$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="ml-2 flex-1 bg-transparent outline-none text-white placeholder-white/40"
              placeholder="type a command..."
            />
          </form>
        </div>
      </div>
    </div>
  )
}
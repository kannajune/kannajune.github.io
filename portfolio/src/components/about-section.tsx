"use client"

import { motion } from "framer-motion"
import { Code, Shield, Brain, Compass } from "lucide-react"

const focusAreas = [
  {
    icon: Code,
    title: "AI coding setup for your team",
    description: "Claude Code with rules for each repository, a separate review step, tests before every commit, and blocks on secrets and deployments. Your developers move faster and you keep control."
  },
  {
    icon: Shield,
    title: "Review of code built with AI",
    description: "An independent look at architecture, security, data access and tests before you launch or bring on real customers, with a clear list of what to fix first."
  },
  {
    icon: Brain,
    title: "AI features that reach production",
    description: "Agents, document reading and assistants that work in a demo, made reliable with evaluation, guardrails, tracing and cost limits."
  },
  {
    icon: Compass,
    title: "Senior technical direction",
    description: "Architecture decisions, delivery and team structure from someone who grew an engineering team from 1 to 35 people and still reviews code."
  }
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left side - Main content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
          >
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                What I help with
              </h2>
            </motion.div>

            {/* Main description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed"
            >
              <p>
                AI writes code quickly. The hard part is knowing whether that code is right, safe and ready
                to release. <b>That is the problem I work on.</b>
              </p>

              <p>
                I led the architecture of a transaction monitoring platform for a bank AML division that
                handles more than 300,000 transactions a day, and delivered a debt collection platform used
                by more than 50,000 people.
              </p>

              <p>
                Today I am <b>Chief Technology Officer at Catalys</b>, where I took LLM and agent workflows
                from prototype to production on a performance marketing platform.
              </p>

              <p>
                I also publish open source tools for AI coding. They are listed below, so you can read how I
                work before you talk to me.
              </p>
            </motion.div>
          </motion.div>

          {/* Right side - Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {focusAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                      <area.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {area.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                      {area.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

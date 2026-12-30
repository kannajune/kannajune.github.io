"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"

interface Project {
  title: string
  description: string
  techStack: string[]
  liveUrl?: string
  year: string
}

const featuredProjects: Project[] = [
  {
    title: "mcp-architect",
    description: "Open source tool, published on PyPI. It gives AI coding assistants a real map of a codebase: structure, dependencies and risky files. It runs on your own machine, so the code never leaves it.",
    techStack: ["Python", "MCP", "Claude", "Open source"],
    liveUrl: "https://github.com/kannajune/mcp-architect",
    year: "2026"
  },
  {
    title: "steerd",
    description: "Open source, early version. When an AI coding agent wants to run a command, you approve, correct or reject it from your phone.",
    techStack: ["Python", "Claude Code hooks", "Open source"],
    liveUrl: "https://github.com/kannajune/steerd",
    year: "2026"
  },
  {
    title: "IoT vending machine platform",
    description: "Moved from constant polling to an event driven design. Cloud cost fell by more than 80% and no features were lost.",
    techStack: ["Python", "FastAPI", "MQTT", "C++"],
    year: "2024"
  }
]

const otherProjects: Project[] = [
  {
    title: "Wibely",
    description: "Entertainment discovery and recommendation platform with personalization and social sharing.",
    techStack: ["Java", "React Native", "Node.js"],
    liveUrl: "https://wibely.com",
    year: "2021"
  },
  {
    title: "Five Element Organic",
    description: "Online store and mobile app with product catalog, payments and order management.",
    techStack: ["Laravel", "MySQL", "Node.js", "React Native"],
    liveUrl: "https://fiveelementorganic.com",
    year: "2020"
  },
  {
    title: "HipHop Tamizha",
    description: "Official artist website and mobile app with music, events and an online store.",
    techStack: ["Laravel", "MySQL", "React Native"],
    liveUrl: "https://hiphoptamizha.com",
    year: "2024"
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Featured Work */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
            Featured Work
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all group"
            >
              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {project.description}
                </p>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-6 inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Read the code
                  </a>
                )}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                    Tech Stack:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Earlier Projects
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm flex items-center"
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Visit Project
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
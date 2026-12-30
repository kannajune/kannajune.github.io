import Image from "next/image"
import { ContactForm } from "@/components/contact-form"

const demo = "mailto:kannajune@gmail.com?subject=20%20minute%20demo"

const steps = [
  { name: "Plan", who: "A person approves", text: "The agent writes the plan. Nobody builds until someone on your team agrees to it.", you: true },
  { name: "Build", who: "Claude Code", text: "It works inside the rules written for that repository." },
  { name: "Review", who: "A second agent", text: "The agent that wrote the code never reviews it." },
  { name: "Test", who: "Your test suite", text: "If a test fails, the commit is refused." },
  { name: "Release", who: "A person approves", text: "The agent cannot deploy without a named approval.", you: true },
]

const services = [
  { title: "AI coding setup for your team", text: "Claude Code set up for your repositories: written rules, a separate review step, tests before every commit, and blocks on secret files and deployments." },
  { title: "Review of code built with AI", text: "I read the architecture, security, data access and tests before you launch, and give you a written list of what to fix first." },
  { title: "AI features that reach production", text: "Agents, document reading and internal assistants. I add the evaluation, guardrails, tracing and cost limits that a demo usually leaves out." },
  { title: "Technical direction", text: "Architecture decisions, hiring and delivery, from someone who still reads and writes the code." },
]

const work = [
  { title: "Transaction monitoring for a bank", meta: "Facctum, 2023 to 2024", text: "Designed the monitoring and alert platform for a bank's anti money laundering division, and led 10 engineers embedded with the bank. It handles more than 300,000 transactions a day." },
  { title: "Debt collection for lenders", meta: "Sumeru, 2016 to 2023", text: "Delivered a collections platform used by more than 50,000 people, and a collections product based on machine learning." },
  { title: "Loan origination and onboarding", meta: "Sumeru, 2016 to 2023", text: "Ran the lending products alongside collections: digital onboarding, loan applications, underwriting workflow and document management. Led the security testing and encryption work for them." },
  { title: "AI in a marketing platform", meta: "Marketing technology company, 2024 to present", text: "Took LLM, RAG and agent workflows from prototype to production, and built the data pipelines that bring in advertising data from Facebook and Google." },
  { title: "Vending machine platform", meta: "Python, MQTT, C++", text: "Rebuilt an IoT system that polled its machines constantly so that it reacts to events. Cloud cost fell by more than 80% and no features were lost." },
]

const clients = ["Two global carmakers", "An international card company", "A leading Asian bank", "Large Indian banks and lenders"]

const skills = [
  { title: "AI", text: "Claude Code, MCP, LLM integration, RAG, LangChain, LangGraph, multi agent systems, evaluation, guardrails and vector databases." },
  { title: "Software", text: "Python, FastAPI, TypeScript, Node.js, React, Next.js, React Native, Angular and GraphQL." },
  { title: "Cloud and data", text: "AWS, Azure, Docker, Kubernetes, Terraform, PostgreSQL, MongoDB, Redis, Kafka and Elasticsearch." },
  { title: "Security", text: "Vulnerability assessment, penetration test fixes and encryption for lending systems." },
  { title: "Leading teams", text: "Hiring, technical interviews, team structure, architecture and code review. More than 10 years of it." },
]

const tools = [
  // To publish the demo video, set `video` below to the link (YouTube, Loom or an MP4). Empty = hidden.
  { title: "crossfireai", meta: "Published on PyPI", href: "https://github.com/kannajune/crossfireai", text: "A framework for multi agent debate between language models: two or more agents argue opposing sides of a question and a judge scores the exchange. It works with OpenAI, Anthropic, Gemini or a local model, and the core has no required dependencies.", video: "" },
  { title: "mcp-architect", meta: "Published on PyPI", href: "https://github.com/kannajune/mcp-architect", text: "Gives an AI coding assistant a map of your codebase: structure, dependencies, circular imports and risky files. It runs on your own machine and makes no network calls." },
  { title: "sql-copilot-agent", meta: "Built with Google ADK and Gemini", href: "https://github.com/kannajune/sql-copilot-agent", text: "An agent that answers questions from a database and adds or updates records. By default it asks before it writes, and it blocks hard deletes and schema changes." },
  { title: "schemaflow", meta: "TypeScript", href: "https://github.com/kannajune/schemaflow", text: "Reads the database schema from your code and draws it as a diagram you can query and edit. No database connection and no LLM." },
  { title: "steerd", meta: "Published on PyPI, early version", href: "https://github.com/kannajune/steerd", text: "Sends Claude Code's permission requests to your phone, where you approve, correct or reject each command." },
]

const jobs = [
  { title: "Chief Technology Officer", meta: "Marketing technology company, October 2024 to present", text: "I own engineering and technical strategy for a performance marketing platform built on React, FastAPI and Azure. I took its LLM, RAG and agent workflows from prototype to production." },
  { title: "Lead Consultant and Solutions Architect", meta: "Facctum, January 2023 to September 2024", text: "Led two product deliveries end to end for a bank's anti money laundering division: architecture, staffing, review and release." },
  { title: "Deputy CTO", meta: "Sumeru Enterprise Tiger Business Solutions, January 2016 to January 2023", text: "Joined as a senior engineer and built the web and mobile team from 1 to 35 people, with five tech leads. Clients included two global carmakers, an international card company, a leading Asian bank and several large Indian banks and lenders." },
  { title: "Technical Lead", meta: "Tesark Technologies, August 2013 to December 2015", text: "Promoted from associate engineer within a year. Led delivery across healthcare, education and online retail projects." },
  { title: "Independent Consultant", meta: "June 2010 to July 2013", text: "Websites and search optimisation for small businesses." },
]

type Row = { title: string; text: string; meta?: string; href?: string; video?: string }

function Rows({ items }: { items: Row[] }) {
  return (
    <ul className="rows">
      {items.map((r) => (
        <li key={r.title}>
          <h3>
            {r.href ? <a href={r.href}>{r.title}</a> : r.title}
            {r.meta && <small>{r.meta}</small>}
          </h3>
          <p>{r.text}</p>
          {r.video && (
            <p className="demo">
              <a href={r.video} target="_blank" rel="noopener noreferrer">▶ Watch the demo</a>
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}

export default function Home() {
  return (
    <>
      <header className="wrap top">
        <strong>Kannan Dharmalingam</strong>
        <nav aria-label="Main">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <div className="hero">
          <div>
            <h1>I help software teams use AI safely, in their code and in their product.</h1>
            <p>
              I am a CTO who still writes code. Most of my work has been for banks and lenders, where a wrong
              release costs money. I bring the same controls to teams that build with AI.
            </p>
            <div className="act">
              <a className="btn" href={demo}>Ask for a 20 minute demo</a>
              <a href="https://github.com/kannajune">Read my code on GitHub</a>
            </div>
          </div>
          <figure>
            <Image src="/kannan.png" alt="Kannan Dharmalingam" width={460} height={460} priority />
            <figcaption>
              <b>Kannan Dharmalingam</b>
              CTO, Bengaluru, India
            </figcaption>
          </figure>
        </div>

        <dl className="wrap nums">
          <div><dt>16+ years</dt><dd>in software, and more than 10 of them leading teams</dd></div>
          <div><dt>300,000+</dt><dd>transactions a day on a bank monitoring platform I designed</dd></div>
          <div><dt>1 to 35</dt><dd>engineers, on a team I built over seven years</dd></div>
        </dl>

        <section className="wrap" id="services">
          <h2>What I can help with</h2>
          <Rows items={services} />
        </section>

        <section className="wrap" id="work">
          <h2>Systems I have delivered</h2>
          <Rows items={work} />
        </section>

        <section className="wrap" id="clients">
          <h2>Who the work was for</h2>
          <p>Delivered with my team at Sumeru, across India, South East Asia, Australia and New Zealand.</p>
          <ul className="clients">
            {clients.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <p className="note">
            Smaller products I have worked on: <a href="https://wibely.com">Wibely</a>,{" "}
            <a href="https://fiveelementorganic.com">Five Element Organic</a>,{" "}
            <a href="https://hiphoptamizha.com">HipHop Tamizha</a> and{" "}
            <a href="https://vasanthamlearning.com">Vasantham Learning</a>.
          </p>
        </section>

        <section className="wrap" id="demo">
          <h2>How a change gets to production</h2>
          <p>This is the setup I show in the demo. The two yellow steps always wait for a person.</p>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.name} className={s.you ? "you" : undefined}>
                <b>{s.name}</b>
                <em>{s.who}</em>
                {s.text}
              </li>
            ))}
          </ol>
          <p className="never">
            Three things are always blocked: reading secret files, committing with failing tests, and deploying
            without approval.
          </p>
        </section>

        <section className="wrap" id="skills">
          <h2>Skills</h2>
          <Rows items={skills} />
        </section>

        <section className="wrap" id="open-source">
          <h2>Tools I publish</h2>
          <p>The code is public, so you can read how I work before we talk.</p>
          <Rows items={tools} />
        </section>

        <section className="wrap" id="experience">
          <h2>Experience</h2>
          <Rows items={jobs} />
          <p className="note">
            AWS Certified DevOps Engineer Professional.{" "}
            <a href="https://certificate.algoexpert.io/SystemsExpert%20Certificate%20SE-9a3aa1c7ba">SystemsExpert certificate</a>{" "}
            in systems design, July 2024. B.E. in Computer Science, Arignar Anna Institute of Science and Technology.
          </p>
        </section>

        <div className="contact" id="contact">
          <div className="wrap">
            <div>
              <h2>Talk to me</h2>
              <p>
                Tell me what your team builds and I will show you the setup in a 20 minute call. I work remotely
                and overlap with the UK, Europe, the Gulf and US Eastern hours.
              </p>
              <ul>
                <li><a href="mailto:kannajune@gmail.com">kannajune@gmail.com</a></li>
                <li><a href="tel:+919543930005">+91 95439 30005</a></li>
                <li><a href="https://linkedin.com/in/kannajune">LinkedIn</a></li>
                <li><a href="https://github.com/kannajune">GitHub</a></li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </div>
      </main>

      <footer className="wrap">Kannan Dharmalingam, Bengaluru, India</footer>
    </>
  )
}

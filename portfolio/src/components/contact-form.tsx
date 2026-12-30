"use client"

import { useState, type FormEvent } from "react"

// Web3Forms public client-side key, safe to commit.
const ACCESS_KEY = "86922e73-a460-4519-a66a-e3c446d48ebc"

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle")

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    // Hidden field: only a bot fills it.
    if (data.botcheck) return setState("sent")
    setState("sending")
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          from_name: "Portfolio Contact Form",
          subject: "Message from kannajune.github.io",
          ...data,
        }),
      })
      const ok = (await res.json()).success
      if (ok) form.reset()
      setState(ok ? "sent" : "failed")
    } catch {
      setState("failed")
    }
  }

  return (
    <form onSubmit={submit}>
      <input className="trap" type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>
        Your name
        <input id="name" name="name" autoComplete="name" required />
      </label>
      <label>
        Your email
        <input id="email" name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        What does your team build, and where does AI worry you?
        <textarea id="message" name="message" rows={5} required />
      </label>
      <button className="btn" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="status" style={{ margin: 0 }}>
        {state === "sent" && "Sent. I will reply by email."}
        {state === "failed" && "That did not send. Please email me at kannajune@gmail.com."}
      </p>
    </form>
  )
}

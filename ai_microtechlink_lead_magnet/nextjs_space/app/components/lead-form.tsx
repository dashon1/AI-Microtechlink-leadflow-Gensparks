
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LeadForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    prompt: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const validEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (!formData.firstName || !formData.lastName || !validEmail(formData.email)) {
      setError("Please complete all required fields with a valid email.")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/submit-lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          prompt: formData.prompt.trim(),
        }),
      })

      if (response.ok) {
        router.push("/confirmation")
      } else {
        throw new Error("Failed to submit form")
      }
    } catch (err) {
      console.error("Form submission error:", err)
      // Still redirect on error as per original spec
      router.push("/confirmation")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    // Clear error when user starts typing
    if (error) {
      setError("")
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="firstName">First Name</label>
      <input
        id="firstName"
        name="firstName"
        type="text"
        required
        value={formData.firstName}
        onChange={handleInputChange}
      />

      <label htmlFor="lastName">Last Name</label>
      <input
        id="lastName"
        name="lastName"
        type="text"
        required
        value={formData.lastName}
        onChange={handleInputChange}
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        required
        inputMode="email"
        value={formData.email}
        onChange={handleInputChange}
      />

      <label htmlFor="prompt">Describe your business process or problem</label>
      <textarea
        id="prompt"
        name="prompt"
        placeholder="We triage 50+ support emails/day; want auto-drafts + tagging."
        value={formData.prompt}
        onChange={handleInputChange}
      />

      <div className="actions">
        <button
          type="submit"
          className="btn"
          aria-busy={isSubmitting}
          disabled={isSubmitting}
        >
          Get My Roadmap
        </button>
        <span className="hint" style={{ color: error ? "#b03030" : "" }}>
          {error || "Expect your guide in 3–5 minutes."}
        </span>
      </div>
    </form>
  )
}

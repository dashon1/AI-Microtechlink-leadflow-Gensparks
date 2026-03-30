
/**
 * Email Service
 * 
 * Supports multiple providers:
 * 1. Resend (recommended) - Set RESEND_API_KEY and FROM_EMAIL in .env
 * 2. Console logging (fallback for development)
 */

interface EmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailOptions): Promise<boolean> {
  const RESEND_API_KEY = process.env.RESEND_API_KEY
  const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@aimicrotechlink.com'

  // If Resend API key is configured, use it
  if (RESEND_API_KEY) {
    try {
      console.log(`Sending email via Resend to ${to}...`)
      
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${RESEND_API_KEY}`
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: [to],
          subject: subject,
          html: html
        })
      })

      if (!response.ok) {
        const error = await response.text()
        console.error('Resend API error:', error)
        return false
      }

      const data = await response.json()
      console.log('Email sent successfully via Resend:', data.id)
      return true

    } catch (error: any) {
      console.error('Failed to send email via Resend:', error.message)
      return false
    }
  }

  // Fallback: Log to console (for development/testing)
  console.log(`\n${"=".repeat(80)}`)
  console.log(`📧 EMAIL (Console Mode - Configure RESEND_API_KEY to send real emails)`)
  console.log(`${"=".repeat(80)}`)
  console.log(`TO: ${to}`)
  console.log(`FROM: ${FROM_EMAIL}`)
  console.log(`SUBJECT: ${subject}`)
  console.log(`${"=".repeat(80)}`)
  console.log(html.substring(0, 500) + '...')
  console.log(`${"=".repeat(80)}\n`)

  // Return true to indicate "success" in console mode
  return true
}

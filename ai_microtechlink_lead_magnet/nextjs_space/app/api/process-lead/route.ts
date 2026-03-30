
import { NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { sendEmail } from "@/lib/email"

export const dynamic = "force-dynamic"
export const maxDuration = 300 // 5 minutes timeout

const prisma = new PrismaClient()

const CALENDLY_URL = "https://calendly.com/aimicrotechlink/30min"
const CONSULTANT_MODEL = "gpt-4.1-mini"
const STYLIST_MODEL = "claude-3-5-sonnet-20241022"

async function callLLMAPI(systemPrompt: string, userPrompt: string, model: string) {
  const startTime = Date.now()
  
  const response = await fetch('https://apps.abacus.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      max_tokens: 3000,
    }),
  })

  if (!response.ok) {
    throw new Error(`LLM API call failed: ${response.statusText}`)
  }

  const data = await response.json()
  const content = data.choices?.[0]?.message?.content || ""
  const tokensIn = data.usage?.prompt_tokens || 0
  const tokensOut = data.usage?.completion_tokens || 0
  const latencyMs = Date.now() - startTime

  return { content, tokensIn, tokensOut, latencyMs }
}

export async function POST(req: NextRequest) {
  const executionStart = new Date()
  
  try {
    const body = await req.json()
    const { leadId } = body

    if (!leadId) {
      return NextResponse.json(
        { error: "Missing leadId" },
        { status: 400 }
      )
    }

    // Fetch lead data
    const lead = await prisma.lead.findUnique({
      where: { id: leadId }
    })

    if (!lead) {
      return NextResponse.json(
        { error: "Lead not found" },
        { status: 404 }
      )
    }

    // Create execution record
    const execution = await prisma.execution.create({
      data: {
        leadId,
        status: "processing",
        startedAt: executionStart,
      }
    })

    try {
      // Step 1: Consultant Agent - Generate Roadmap
      console.log(`Generating roadmap for lead ${leadId}...`)
      
      const consultantSystemPrompt = `You are a senior AI automation consultant for AI Microtechlink. From a single user prompt, produce a concise, client-ready AI Implementation Roadmap with:
- Problem diagnosis (current workflow, pain, time cost)
- Inefficiencies (bullets)
- Roadmap Phases:
  • Phase A (Quick Win/MVP, 1–2 days): triggers, minimal components, expected results
  • Phase B (Scalable Solution, 1–2 weeks): system components (knowledge base, unified processor, feedback loop, dashboard)
  • Phase C (Long-term Enhancements): private LLM, continuous learning, multi-channel, CRM integration, compliance
- Estimated ROI table (label assumptions; keep numbers illustrative unless provided)
- Implementation steps (5 bullets)
- Close with: "If you'd like to take the next step, book a discovery call here: ${CALENDLY_URL}"

Constraints: Do not fabricate specific prices; if unknown, label as assumption. Keep it actionable and skimmable.`

      const consultantPrompt = lead.prompt || "General business process automation inquiry"
      
      const consultantResult = await callLLMAPI(
        consultantSystemPrompt,
        consultantPrompt,
        CONSULTANT_MODEL
      )

      console.log(`Consultant agent completed in ${consultantResult.latencyMs}ms`)

      // Step 2: Stylist Agent - Convert to HTML
      console.log(`Styling roadmap for lead ${leadId}...`)
      
      const stylistSystemPrompt = `Convert the provided consultation text into semantically structured, responsive HTML with:
• <h1> title, <h2> section heads, readable paragraphs
• Clean table markup for ROI
• Consistent font stack; generous line-height; max-width container
• Color accents aligned to #7ec8ff (AI Microtechlink light blue theme)
• A final CTA block styled as a prominent button linking to ${CALENDLY_URL}
• No external CSS/JS; inline <style> only; no images

Output only a complete <!doctype html> document.`

      const stylistResult = await callLLMAPI(
        stylistSystemPrompt,
        consultantResult.content,
        STYLIST_MODEL
      )

      console.log(`Stylist agent completed in ${stylistResult.latencyMs}ms`)

      // Step 3: Send Email
      console.log(`Sending email to ${lead.email}...`)
      const emailSent = await sendEmail({
        to: lead.email,
        subject: `Your Free AI Implementation Roadmap — AI Microtechlink`,
        html: stylistResult.content
      })

      if (!emailSent) {
        console.warn(`Warning: Email delivery may have failed for ${lead.email}`)
      } else {
        console.log(`✅ Email sent successfully to ${lead.email}`)
      }

      // Step 4: Store Report
      await prisma.report.create({
        data: {
          leadId,
          consultantText: consultantResult.content,
          stylistHtml: stylistResult.content,
          modelConsultant: CONSULTANT_MODEL,
          modelStylist: STYLIST_MODEL,
          durationMs: consultantResult.latencyMs + stylistResult.latencyMs,
          tokensIn: consultantResult.tokensIn + stylistResult.tokensIn,
          tokensOut: consultantResult.tokensOut + stylistResult.tokensOut,
        }
      })

      // Step 5: Update execution status
      await prisma.execution.update({
        where: { id: execution.id },
        data: {
          status: "success",
          finishedAt: new Date(),
        }
      })

      console.log(`Successfully processed lead ${leadId}`)

      return NextResponse.json({ 
        success: true,
        message: "Roadmap generated and email sent"
      })

    } catch (error: any) {
      // Update execution with error
      await prisma.execution.update({
        where: { id: execution.id },
        data: {
          status: "error",
          finishedAt: new Date(),
          error: error.message || "Unknown error"
        }
      })

      throw error
    }

  } catch (error: any) {
    console.error("Error processing lead:", error)
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    )
  }
}

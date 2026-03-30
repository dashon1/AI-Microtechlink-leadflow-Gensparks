
import { NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import crypto from "crypto"

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

function getClientIP(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for")
  const realIP = req.headers.get("x-real-ip")
  
  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }
  
  if (realIP) {
    return realIP
  }
  
  return "unknown"
}

function hashIP(ip: string): string {
  return crypto.createHash("sha256").update(ip).digest("hex")
}

function validEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { firstName, lastName, email, prompt } = body

    // Validation
    if (!firstName || !lastName || !email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    if (!validEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      )
    }

    // Get and hash client IP
    const clientIP = getClientIP(req)
    const ipHash = hashIP(clientIP)

    // Save lead to database
    const lead = await prisma.lead.create({
      data: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        prompt: (prompt || "").trim(),
        ipHash,
      },
    })

    // Log successful submission
    console.log(`Lead created: ${lead.id} for ${email}`)

    // Trigger async workflow processing
    // Use localhost for internal API call to avoid CORS/network issues
    const processUrl = `http://localhost:${process.env.PORT || 3000}/api/process-lead`
    console.log(`Triggering workflow at: ${processUrl}`)
    
    // Fire and forget with proper error handling
    fetch(processUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ leadId: lead.id }),
    })
    .then(res => {
      if (res.ok) {
        console.log(`Workflow triggered successfully for lead ${lead.id}`)
      } else {
        console.error(`Workflow trigger failed with status ${res.status}`)
      }
      return res.json()
    })
    .then(data => console.log('Workflow response:', data))
    .catch(err => {
      console.error('Failed to trigger workflow:', err.message)
    })
    
    // Don't wait for the workflow to complete

    return NextResponse.json({ 
      success: true, 
      leadId: lead.id 
    })

  } catch (error) {
    console.error("Error creating lead:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

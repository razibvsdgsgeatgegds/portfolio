import { NextRequest, NextResponse } from "next/server"

// Mock email sending - replace with your email service
async function sendEmail(
  name: string,
  email: string,
  subject: string,
  message: string
) {
  // This is a placeholder. In production, you would:
  // 1. Use an email service like SendGrid, Mailgun, or Resend
  // 2. Send the email to your email address
  // 3. Optionally send a confirmation email to the user

  console.log("Contact Form Submission:", {
    name,
    email,
    subject,
    message,
    timestamp: new Date().toISOString(),
  })

  // For now, just return success
  return true
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate inputs
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      )
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Invalid email address" },
        { status: 400 }
      )
    }

    // Attempt to send email
    await sendEmail(name, email, subject, message)

    return NextResponse.json(
      { success: true, message: "Message sent successfully!" },
      { status: 200 }
    )
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { success: false, message: "Failed to send message" },
      { status: 500 }
    )
  }
}

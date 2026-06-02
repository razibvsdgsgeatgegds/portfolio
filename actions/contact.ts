"use server"

import { z } from "zod"

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
})

export async function submitContactForm(formData: FormData) {
  try {
    // Extract form data
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const subject = formData.get("subject") as string
    const message = formData.get("message") as string

    // Validate form data
    const validatedFields = formSchema.safeParse({
      name,
      email,
      subject,
      message,
    })

    if (!validatedFields.success) {
      return {
        success: false,
        message: "Validation failed. Please check your inputs.",
      }
    }

    // In production environment, try to send email
    if (process.env.NODE_ENV === "production" && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        // Dynamically import nodemailer only in production
        const nodemailer = (await import("nodemailer")).default

        // Configure email transporter
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        })

        // Email content
        const mailOptions = {
          from: email,
          to: "worldcoders17@gmail.com", // Your email address
          subject: `Portfolio Contact: ${subject}`,
          html: `
            <h3>New message from your portfolio</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong> ${message}</p>
          `,
        }

        // Send email
        await transporter.sendMail(mailOptions)

        console.log("Email sent successfully")
      } catch (emailError) {
        console.error("Failed to send email:", emailError)
        // Continue execution - we'll still return success to the user
        // but log the error server-side
      }
    } else {
      // In development/preview, just log the message
      console.log("Preview mode or missing email credentials. Would send email with:", {
        to: "worldcoders17@gmail.com",
        from: email,
        subject: `Portfolio Contact: ${subject}`,
        name,
        message,
      })
    }

    return {
      success: true,
      message: "Thank you for your message! I'll get back to you soon.",
    }
  } catch (error) {
    console.error("Contact form error:", error)
    return {
      success: false,
      message: "Something went wrong. Please try again later.",
    }
  }
}

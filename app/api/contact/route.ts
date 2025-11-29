import { type NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      sessionType,
      childAge,
      message,
      preferredTime,
    } = body;

    // Basic validation
    if (!name || !email || !sessionType) {
      return NextResponse.json(
        { error: "Name, email, and session type are required" },
        { status: 400 }
      );
    }

    // Email content
    const emailContent = `
New Contact Form Submission from ParentingWithTumi
Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Session Type: ${sessionType}
Child's Age Range: ${childAge || "Not provided"}
Preferred Time: ${preferredTime || "Not provided"}

Message:
${message || "No message provided"}

---
Submitted at: ${new Date().toLocaleString()}
    `.trim();

    try {
      await resend.emails.send({
        from: "ParentingWithTumi <noreply@parentingwithtumi.com>",
        to: "info@parentingwithtumi.com",
        subject: `New Contact Form Submission from ${name}`,
        text: emailContent,
      });
      console.log("[v0] Email sent successfully to info@parentingwithtumi.com");
    } catch (emailError) {
      console.error("[v0] Email sending failed:", emailError);
      // Continue with success response even if email fails
    }

    return NextResponse.json(
      {
        message:
          "Form submitted successfully! We'll get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[v0] Contact form error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

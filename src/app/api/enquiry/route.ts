import { NextRequest, NextResponse } from "next/server";

interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const eventType = body.eventType?.trim() || "";
    const eventDate = body.eventDate?.trim() || "";
    const message = body.message?.trim() || "";

    if (!name || !email || !eventType || !message) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // In production, integrate with Resend, SendGrid, Postmark, or CRM webhook here.
    return NextResponse.json(
      {
        success: true,
        referenceId: `JV-${Date.now().toString(36).toUpperCase()}`,
        received: { name, email, phone, eventType, eventDate },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

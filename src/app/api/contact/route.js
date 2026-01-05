import { NextResponse } from "next/server";
import { Resend } from "resend";
export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body || {};

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const toAddress = "abrahamizuma55@gmail.com"; // update if needed

    const subject = "New Service Request from " + name;
    const safeMessage = String(message || "").replace(/\n/g, "<br/>");
    const html = [
      '<div style="font-family: Arial, sans-serif; line-height: 1.6;">',
      '<h2>New Service Request</h2>',
      '<p><strong>Name:</strong> ' + name + '</p>',
      '<p><strong>Email:</strong> ' + email + '</p>',
      '<p><strong>Phone:</strong> ' + phone + '</p>',
      '<p><strong>Message:</strong></p>',
      '<p>' + safeMessage + '</p>',
      '</div>'
    ].join("");

    const sendOptions = {
      from: "Abraham AutoCare <onboarding@resend.dev>",
      to: [toAddress],
      subject,
      html,
    };
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (emailRegex.test(email)) {
      // Use the expected key and format for Resend
      sendOptions.reply_to = `${name} <${email}>`;
    }

    const { error } = await resend.emails.send(sendOptions);

    if (error) {
      return NextResponse.json({ error: error.message || String(error) }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Unexpected error" },
      { status: 500 }
    );
  }
}

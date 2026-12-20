import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const plans: Record<string, string> = { Premium: "$50/month", VIP: "$70/month", Gold: "$100/month" };
const methods = new Set(["Apple Gift Card", "Razer Gold Card", "Steam Gift Card", "iTunes Gift Card", "Nike Gift Card", "Foot Locker Gift Card"]);

export async function POST(request: NextRequest) {
  const apiKey = process.env.BREVO_API_KEY;
  const sender = process.env.BREVO_SENDER_EMAIL;
  const recipient = process.env.ADMIN_EMAIL || "shaehaesicks20@gmail.com";
  if (!apiKey || !sender) {
    return NextResponse.json({ error: "Payment email delivery is not configured yet. Please contact support before sending payment." }, { status: 503 });
  }

  try {
    const form = await request.formData();
    const email = String(form.get("email") || "").trim();
    const plan = String(form.get("plan") || "");
    const method = String(form.get("paymentMethod") || "");
    const safeConfirm = form.get("safeConfirm") === "on";
    const file = form.get("evidence");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Enter a valid account email." }, { status: 400 });
    if (!plans[plan] || !methods.has(method)) return NextResponse.json({ error: "Select a valid plan and gift card type." }, { status: 400 });
    if (!safeConfirm) return NextResponse.json({ error: "Please confirm that all redemption codes and PINs are hidden." }, { status: 400 });
    if (!(file instanceof File) || !allowedTypes.has(file.type) || file.size === 0 || file.size > 6 * 1024 * 1024) {
      return NextResponse.json({ error: "Upload one JPEG, PNG or WEBP image up to 6 MB." }, { status: 400 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const attachment = { name: file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100) || "gift-card-evidence", content: bytes.toString("base64") };
    const payload = {
      sender: { name: "ShaeFanpage Support", email: sender },
      to: [{ email: recipient }],
      replyTo: { email },
      subject: "New ShaeFanpage gift-card payment submission",
      textContent: [
        "A new gift-card payment submission requires manual review.",
        `Member email: ${email}`,
        `Plan: ${plan} (${plans[plan]})`,
        `Gift card type: ${method}`,
        "The attached image was submitted as evidence. The member confirmed that redemption codes and PINs are hidden.",
        "Do not approve membership until the gift card value and validity have been independently verified."
      ].join("\n"),
      attachment: [attachment]
    };

    const sent = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json", "accept": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store"
    });
    if (!sent.ok) {
      console.error("Brevo payment notification failed:", sent.status, await sent.text());
      return NextResponse.json({ error: "Support email delivery failed. Please try again later." }, { status: 502 });
    }
    return NextResponse.json({ ok: true, status: "pending_review" });
  } catch (error) {
    console.error("Payment submission error:", error);
    return NextResponse.json({ error: "Unable to process this submission right now." }, { status: 500 });
  }
}

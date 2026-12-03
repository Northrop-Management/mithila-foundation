const enquiryTypes = new Set([
  "General enquiry",
  "Volunteer enquiry",
  "Partnership enquiry",
  "Programme information",
  "Donation information",
  "Other",
]);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM_EMAIL;
  const recipient = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !sender || !recipient) {
    return Response.json(
      { error: "The contact service is not configured. Please try again later." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return badRequest("Please submit a valid enquiry.");
  }

  if (!isRecord(payload)) {
    return badRequest("Please submit a valid enquiry.");
  }

  const name = readString(payload.name);
  const email = readString(payload.email);
  const phone = readString(payload.phone);
  const interest = readString(payload.interest);
  const subject = readString(payload.subject);
  const message = readString(payload.message);

  if (!name || name.length > 120) {
    return badRequest("Please enter your name (up to 120 characters).");
  }

  if (email.length > 254 || !emailPattern.test(email)) {
    return badRequest("Please enter a valid email address.");
  }

  if (phone.length > 40) {
    return badRequest("Please keep your phone number under 40 characters.");
  }

  if (!enquiryTypes.has(interest)) {
    return badRequest("Please choose what your enquiry is about.");
  }

  if (!subject || subject.length > 160) {
    return badRequest("Please enter a subject (up to 160 characters).");
  }

  if (!message || message.length > 5000) {
    return badRequest("Please enter a message of up to 5,000 characters.");
  }

  const emailSubject = `Contact enquiry: ${subject.replace(/[\r\n]+/g, " ")}`;
  const emailText = [
    "New contact enquiry from the foundation website",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Enquiry type: ${interest}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: emailSubject,
        text: emailText,
      }),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    console.error("Contact email provider request failed before a response.");
    return Response.json(
      { error: "We couldn't send your enquiry right now. Please try again later." },
      { status: 502 },
    );
  }

  if (!providerResponse.ok) {
    console.error(
      `Contact email provider returned status ${providerResponse.status}.`,
    );
    return Response.json(
      { error: "We couldn't send your enquiry right now. Please try again later." },
      { status: 502 },
    );
  }

  return Response.json({
    message: "Thank you. Your enquiry has been sent to our team.",
  });
}

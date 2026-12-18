import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

interface ContactPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  details?: string;
}

const ALLOWED_PROJECT_TYPES = new Set([
  "Residential Interiors",
  "Commercial Interiors",
  "Architectural Design",
  "Space Planning",
  "Turnkey Interior Solutions",
  "Renovation & Remodeling",
]);

function generateReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `DOM-${datePart}-${randomPart}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;

    const fullName = (body.fullName || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const projectType = (body.projectType || "").trim();
    const budget = (body.budget || "").trim();
    const details = (body.details || "").trim();

    const errors: Record<string, string> = {};

    if (fullName.length < 2 || fullName.length > 120) {
      errors.fullName = "Please enter your full name.";
    }
    if (phone.replace(/\D/g, "").length < 7 || phone.length > 30) {
      errors.phone = "Please provide a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      errors.email = "Please provide a valid email address.";
    }
    if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
      errors.projectType = "Please choose a valid project type.";
    }
    if (details.length < 15 || details.length > 4000) {
      errors.details =
        "Please include project details (minimum 15 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields.",
          errors,
        },
        { status: 400 }
      );
    }

    const referenceId = generateReferenceId();
    const record = {
      id: referenceId,
      receivedAt: new Date().toISOString(),
      fullName,
      phone,
      email,
      projectType,
      budget: budget || null,
      details,
    };

    // Persist inquiry cleanly to local server storage
    const dataDir = path.join(process.cwd(), "data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(
      path.join(dataDir, "inquiries.jsonl"),
      `${JSON.stringify(record)}\n`,
      "utf8"
    );

    // Optional production webhook forwarding when CONTACT_WEBHOOK_URL is configured
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Your inquiry was saved locally, but external notification delivery failed.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        id: referenceId,
        message:
          "Thank you. Your inquiry has been received and logged by DOMUS ARCHITECTS.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process inquiry at the moment. Please try again.",
      },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { CONTACT_EMAIL, buildWhatsAppUrl } from "@/lib/site";

interface ContactPayload {
  type?: "contact" | "game-demo";
  name?: string;
  business?: string;
  task?: string;
  siteType?: string;
  goal?: string;
  contact?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const type = body.type === "game-demo" ? "game-demo" : "contact";

    if (type === "game-demo") {
      const siteType = (body.siteType || "").trim();
      const goal = (body.goal || "").trim();
      const contact = (body.contact || "").trim();

      if (!siteType || !goal || !contact) {
        return NextResponse.json(
          {
            ok: false,
            error: "Please fill in your site type, goal, and contact details.",
          },
          { status: 400 }
        );
      }

      const summary = `Game demo request | Site type: ${siteType} | Goal: ${goal} | Contact: ${contact}`;
      console.info("[Made by Kubo /api/contact]", summary);

      const whatsappUrl = `https://wa.me/2348133710146?text=${encodeURIComponent(
        `Hi Shalom, I would like to request a Made by Kubo game demo.\nSite type: ${siteType}\nGoal: ${goal}\nContact: ${contact}`
      )}`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `Game demo request (${siteType})`
      )}&body=${encodeURIComponent(
        `Hi Shalom,\n\nI would like to request a game demo or pilot.\n\nSite type: ${siteType}\nGoal: ${goal}\nContact: ${contact}\n`
      )}`;

      return NextResponse.json({
        ok: true,
        message:
          "Request received. For the quickest reply, you can also open the prefilled WhatsApp or email message below.",
        whatsappUrl,
        mailtoUrl,
      });
    }

    const name = (body.name || "").trim();
    const business = (body.business || "").trim();
    const task = (body.task || "").trim();

    if (!name || !business || !task) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please fill in your name, business, and biggest repetitive task.",
        },
        { status: 400 }
      );
    }

    const summary = `Free check request | Name: ${name} | Business: ${business} | Task: ${task}`;
    console.info("[Made by Kubo /api/contact]", summary);

    const whatsappUrl = `https://wa.me/2348133710146?text=${encodeURIComponent(
      `Hi Shalom, I visited Made by Kubo and would like to book a Free 20-Minute Workflow & Security Check. Name: ${name} | My business: ${business} | Biggest repetitive task: ${task}`
    )}`;
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Free 20-Min Workflow & Security Check (${business})`
    )}&body=${encodeURIComponent(
      `Hi Shalom,\n\nI would like to book a Free 20-Minute Workflow & Security Check.\n\nName: ${name}\nBusiness: ${business}\nBiggest repetitive task: ${task}\n`
    )}`;

    return NextResponse.json({
      ok: true,
      message:
        "Details captured. Tap WhatsApp or email below if you want to start the chat immediately.",
      whatsappUrl: whatsappUrl || buildWhatsAppUrl(),
      mailtoUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not read your request. Please try again." },
      { status: 400 }
    );
  }
}

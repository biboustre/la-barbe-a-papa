import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const formNote =
      typeof body.form_note === "string" ? body.form_note.trim() : "";

    if (formNote) {
      return NextResponse.json({ message: "Demande reçue." });
    }

    if (
      !name ||
      name.length > 80 ||
      !EMAIL_PATTERN.test(email) ||
      email.length > 120 ||
      message.length < 10 ||
      message.length > 2000 ||
      phone.length > 30
    ) {
      return NextResponse.json(
        { message: "Merci de vérifier les informations du formulaire." },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !to || !from) {
      return NextResponse.json(
        {
          message:
            "Le formulaire n'est pas encore configuré. Utilisez l'email ou le téléphone indiqué sur le site.",
        },
        { status: 503 },
      );
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Nouvelle demande de ${name}`,
        html: `<h1>Nouvelle demande</h1><p><strong>Nom :</strong> ${escapeHtml(name)}</p><p><strong>Email :</strong> ${escapeHtml(email)}</p><p><strong>Téléphone :</strong> ${escapeHtml(phone || "Non renseigné")}</p><p><strong>Message :</strong></p><p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>`,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          message:
            "L'envoi a échoué. Merci de réessayer ou de nous contacter directement.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ message: "Demande envoyée." });
  } catch {
    return NextResponse.json({ message: "Requête invalide." }, { status: 400 });
  }
}

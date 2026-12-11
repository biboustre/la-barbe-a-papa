"use client";

import { type FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const inputClassName =
  "mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-zinc-100";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const isLoading = status === "loading";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Une erreur est survenue.");
      }

      form.reset();
      setStatus("success");
      setMessage("Merci. Votre demande a bien été envoyée.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Impossible d'envoyer votre demande.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 text-zinc-950 shadow-2xl shadow-black/20 sm:p-8 lg:p-10"
    >
      <div>
        <p className="text-lg font-semibold">Votre demande</p>
        <p className="mt-2 text-sm leading-6 text-zinc-500">
          Quelques informations suffisent pour commencer.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-zinc-800">
          Nom
          <input
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            disabled={isLoading}
            className={inputClassName}
          />
        </label>

        <label className="text-sm font-medium text-zinc-800">
          Email
          <input
            type="email"
            name="email"
            required
            maxLength={120}
            autoComplete="email"
            disabled={isLoading}
            className={inputClassName}
          />
        </label>
      </div>

      <label className="mt-5 block text-sm font-medium text-zinc-800">
        Téléphone
        <input
          type="tel"
          name="phone"
          maxLength={30}
          autoComplete="tel"
          disabled={isLoading}
          className={inputClassName}
        />
      </label>

      <label className="mt-5 block text-sm font-medium text-zinc-800">
        Votre besoin
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          disabled={isLoading}
          placeholder="Décrivez brièvement votre projet..."
          className={`${inputClassName} resize-y`}
        />
      </label>

      <label className="absolute -left-[9999px]" aria-hidden="true">
        Ne pas remplir ce champ
        <input
          name="form_note"
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore
          data-lpignore="true"
          data-form-type="other"
        />
      </label>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isLoading ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>

      <p
        aria-live="polite"
        className={`mt-5 text-sm ${
          status === "error"
            ? "text-red-700"
            : status === "success"
              ? "text-green-700"
              : "text-zinc-500"
        }`}
      >
        {message || "Vos informations restent confidentielles."}
      </p>
    </form>
  );
}

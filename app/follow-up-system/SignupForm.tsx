"use client";

import React, { useState } from "react";

// Same Formspree endpoint as the main site's forms. The destination email
// (erick.madrid@huginnassist.com) is configured in the Formspree dashboard.
// Signups are tagged with source "Follow-Up System mini-course signup" so
// they are easy to tell apart from regular contact inquiries.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xbgylvod";
const CONTACT_EMAIL = "erick.madrid@huginnassist.com";

const inputClass =
  "w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500";

type Status = "idle" | "sending" | "sent" | "error";

export default function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", gotcha: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.gotcha) return; // spam trap
    if (!form.name.trim() || !form.email.trim()) return;

    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _replyto: form.email,
          _subject: `New Follow-Up System signup: ${form.name}`,
          source: "Follow-Up System mini-course signup",
          message:
            "Please send me The Follow-Up System, the free 5-email mini-course from Huginn Assist.",
        }),
      });
      if (!res.ok) throw new Error(`Form service responded ${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="py-6 text-center">
        <h3 className="text-2xl font-semibold text-white">
          You&rsquo;re on the list.
        </h3>
        <p className="mt-3 leading-7 text-slate-300">
          Thanks — your signup reached Erick at Huginn Assist. Email 1 of The
          Follow-Up System comes first, then one email a day for the next four
          days. If you don&rsquo;t see it, check spam, or email{" "}
          {CONTACT_EMAIL}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="fs-name" className="mb-1 block text-sm text-slate-300">
          First name*
        </label>
        <input
          id="fs-name"
          type="text"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Your first name"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="fs-email" className="mb-1 block text-sm text-slate-300">
          Email*
        </label>
        <input
          id="fs-email"
          type="email"
          name="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@yourshop.com"
          className={inputClass}
        />
      </div>

      {/* Spam trap: hidden from people, filled in by bots. */}
      <input
        type="text"
        name="gotcha"
        value={form.gotcha}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-2xl bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-3 font-medium text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.03] hover:shadow-sky-400/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Signing you up…" : "Send me the free course"}
      </button>

      {status === "error" && (
        <p className="text-sm text-rose-300" role="alert">
          Something went wrong sending that. Please try again or email{" "}
          {CONTACT_EMAIL}.
        </p>
      )}

      <p className="text-xs leading-5 text-slate-400">
        Your details go only to Erick at Huginn Assist. No spam, no sharing or
        selling, and no daily sales emails after the course — that&rsquo;s the
        whole point of it.
      </p>
    </form>
  );
}

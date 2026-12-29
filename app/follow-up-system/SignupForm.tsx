"use client";

import React, { useState } from "react";

// Signups post directly to the Zoho Campaigns "Follow-Up System" list
// (double opt-in is ON for the org, so Zoho emails a confirmation link
// first; the course workflow starts only after the person confirms).
// Zoho's weboptin endpoint does not return CORS headers, so the request
// is sent with mode "no-cors": the submission lands, but the browser
// cannot read Zoho's response — completing the request is treated as
// success and the copy tells the visitor to check their inbox.
const ZOHO_ENDPOINT = "https://zbudsv-zngp.maillist-manage.com/weboptin.zc";
const CONTACT_EMAIL = "erick.madrid@huginnassist.com";

// Hidden fields copied character-for-character from the Zoho Campaigns
// signup form's own embed code ("Follow-Up System", form ID
// 1752399000000049289, list "Follow-Up System"), captured 2026-12-28.
// NOTE: the form identifier field is zc_formIx (capital I), and Zoho
// also requires zcvers, mode, zc_trackCode and viewFrom — a first
// version built from partial notes missed these and Zoho silently
// dropped the submissions. Match this set exactly.
const ZOHO_HIDDEN_FIELDS: Record<string, string> = {
  submitType: "optinCustomView",
  emailReportId: "",
  formType: "QuickForm",
  zx: "136d33ffc",
  zcvers: "3.0",
  oldListIds: "",
  mode: "OptinCreateView",
  zcld: "11851c59b1bc0b083",
  // zctd carries the form's selected TOPIC token. It was empty until the
  // "Marketing" topic was selected on the form (2026-12-28 evening), when
  // Zoho's own embed code changed it to the value below. With the stale
  // empty value, Zoho silently dropped submissions. If the form's topic
  // ever changes, re-capture the embed code and update this value.
  zctd: "11851c59b1bc0af71",
  document_domain: "",
  zc_Url: "zbudsv-zngp.maillist-manage.com",
  new_optin_response_in: "0",
  zc_trackCode: "ZCFORMVIEW",
  zc_formIx:
    "3ze7069b98ea2543cfabebef59dfd47713ee4e7488d8eca33377b88e378ad22dc7",
  viewFrom: "URL_ACTION",
};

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
      const body = new URLSearchParams({
        ...ZOHO_HIDDEN_FIELDS,
        CONTACT_EMAIL: form.email.trim(),
        FIRSTNAME: form.name.trim(),
      });
      await fetch(ZOHO_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="py-6 text-center">
        <h3 className="text-2xl font-semibold text-white">
          One more step — check your email.
        </h3>
        <p className="mt-3 leading-7 text-slate-300">
          We just sent a confirmation email from {CONTACT_EMAIL}. Click the
          confirm link in it and you&rsquo;re in: Email 1 of The Follow-Up
          System follows right after, then one email a day for the next four
          days. Don&rsquo;t see it? Check spam — the confirmation has to be
          clicked before anything else can reach you.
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

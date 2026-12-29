"use client";

import React from "react";

// The signup form is Zoho Campaigns' own hosted form, embedded via
// iframe (their official embed for this form). Lesson from 2026-12-28:
// a hand-built POST copying the form's fields was silently dropped by
// Zoho once a topic was attached to the form — Zoho's own submit flow
// does more than the static field set shows. The vendor embed is the
// same code path as the hosted form (zc.vg/6YRaL), which is verified
// working end to end: signup -> confirmation email -> course workflow.
const ZOHO_FORM_SRC =
  "https://zbudsv-zngp.maillist-manage.com/ua/Optin?od=11287ecdbe7ce9&zx=136d33ffc&ID=11851c59b1bc0b083&sD=11851c59b1bc0b089";
const ZOHO_FORM_URL = "https://zc.vg/6YRaL";
const CONTACT_EMAIL = "erick.madrid@huginnassist.com";

export default function SignupForm() {
  return (
    <div>
      <iframe
        title="Sign up for The Follow-Up System, the free 5-email mini-course from Huginn Assist"
        src={ZOHO_FORM_SRC}
        className="w-full rounded-2xl border border-slate-700 bg-white"
        style={{ height: 320 }}
        loading="lazy"
      />
      <p className="mt-4 text-xs leading-5 text-slate-400">
        After you join, Zoho sends a confirmation email from {CONTACT_EMAIL}{" "}
        — click the confirm link in it and Email 1 follows right after. Your
        details go only to Erick at Huginn Assist. No spam, no sharing or
        selling, and no daily sales emails after the course — that&rsquo;s
        the whole point of it. Form not loading?{" "}
        <a
          href={ZOHO_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-300 underline"
        >
          Open the signup form in a new tab
        </a>
        .
      </p>
    </div>
  );
}

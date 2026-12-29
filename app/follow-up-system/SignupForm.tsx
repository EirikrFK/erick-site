"use client";

import React from "react";

// The signup itself runs on Zoho Campaigns' own hosted form, linked
// from the button below. Why (2026-12-28, learned the hard way):
//  - A hand-built form posting to Zoho's weboptin endpoint worked only
//    until a topic was attached to the form; after that, Zoho silently
//    dropped every submission from this site while accepting the same
//    signups from its own pages.
//  - An iframe embed built from a captured form URL went stale the
//    same way — Zoho regenerates form tokens when form settings
//    change, and any copied URL/field set rots.
//  - The hosted form's short URL (zc.vg) is resolved by Zoho itself to
//    the form's current address, so it cannot go stale. The full chain
//    through it is verified end to end: signup -> confirmation email
//    -> workflow -> Email 1 delivered.
const ZOHO_FORM_URL = "https://zc.vg/6YRaL";
const CONTACT_EMAIL = "erick.madrid@huginnassist.com";

export default function SignupForm() {
  return (
    <div>
      <a
        href={ZOHO_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full rounded-2xl bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-3 text-center font-medium text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.03] hover:shadow-sky-400/30"
      >
        Send me the free course
      </a>
      <p className="mt-4 text-xs leading-5 text-slate-400">
        The button opens the signup form (first name and email — that&rsquo;s
        it). Zoho then sends a confirmation email from {CONTACT_EMAIL}:
        click the confirm link in it and Email 1 follows right after, then
        one email a day for the next four days. Your details go only to
        Erick at Huginn Assist. No spam, no sharing or selling, and no daily
        sales emails after the course — that&rsquo;s the whole point of it.
      </p>
    </div>
  );
}

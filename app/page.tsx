"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

type Message = {
  role: "assistant" | "user";
  text: string;
};

type Reply = {
  text: string;
  askContact: boolean;
};

type Need = "Website" | "Lead capture" | "Ads + full system" | "Not sure";

type SendStatus = "idle" | "sending" | "sent" | "error";

// Formspree endpoint for all form submissions. The destination email
// (erick.madrid@huginnassist.com) is configured in the Formspree dashboard.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xbgylvod";
const CONTACT_EMAIL = "erick.madrid@huginnassist.com";

const PROMPTS = [
  "How much does it cost?",
  "I run an auto shop — how would this work?",
  "I run a landscaping company — how would this work?",
  "Do you work with businesses outside New Mexico?",
  "Can I talk to a human?",
];

const REPLIES = {
  cost: "Real numbers: a Launch Website is $750 one-time. Huginn Assist lead capture is $500 setup + $297/month. The full Growth System — website help, assistant, and Meta ads management — is $1,250 setup + $697/month, with ad budget paid directly to Meta. Right now I'm taking 3 founding clients at $750 setup + $497/month for the first 3 months. Want me to send the breakdown? Leave your name and best email or phone below.",
  auto: "For an auto shop, I'd train the assistant on your services, hours, and pricing. After hours it answers questions like 'Do you do brakes?' or 'How much for an oil change?', then captures the customer's name, phone, vehicle, and service needed, and notifies you instantly — so your morning starts with a callback list instead of missed calls. If you close early, it covers every evening inquiry. Want to see it answer as your shop? Leave your business name and best contact below. It doesn't book into your calendar by itself — it captures the job details and notifies you instantly so you can confirm the appointment with one text or call.",
  landscaping:
    "For a landscaping company, the assistant answers questions about services, service area, and free estimates, then captures name, phone, address area, and job type — cleanup, maintenance, sprinkler repair — even evenings and weekends when homeowners are searching. You get notified instantly and can reply first, which is usually who wins the job. Want a demo built around your services? Leave your business name and best contact below.",
  remote:
    "Yes — most of the setup is remote. Your website, ads, and AI assistant are built and managed online, and we communicate by text and email. I work with home-service businesses across the US.",
  location:
    "Yes — I'm Erick, the owner. I'm based in New Mexico and work with home-service businesses across the US, all remotely. I do most things in writing so nothing gets lost: text me at (575) 489-9282, email erick.madrid@huginnassist.com, or use the form below and I'll reply within one business day. If you'd rather talk it through by phone, leave your number and a good time and I'll call you.",
  human:
    "Yes — I'm Erick, the owner. I'm based in New Mexico and work with home-service businesses across the US, all remotely. I do most things in writing so nothing gets lost: text me at (575) 489-9282, email erick.madrid@huginnassist.com, or use the form below and I'll reply within one business day. If you'd rather talk it through by phone, leave your number and a good time and I'll call you.",
  fallback:
    "Good question — that one's better answered by Erick directly so you get an exact answer, not a guess. Leave your name and best email or phone below, or email erick.madrid@huginnassist.com, and he'll reply within one business day.",
};

function getReply(input: string): Reply {
  const t = input.trim().toLowerCase();

  if (/(human|real person|talk to|speak to|speak with|erick)/.test(t)) {
    return { text: REPLIES.human, askContact: true };
  }
  if (/(landscap|lawn|yard|sprinkler|garden)/.test(t)) {
    return { text: REPLIES.landscaping, askContact: true };
  }
  if (/(\bauto\b|mechanic|brakes?|oil change|\btires?\b|garage|vehicle|car repair)/.test(t)) {
    return { text: REPLIES.auto, askContact: true };
  }
  const asksCost = /(cost|price|pricing|how much)/.test(t);
  if (/(outside|other states?|out of state|nationwide|anywhere|remote|across the us|\bus\b|\busa\b|united states)/.test(t) && !asksCost) {
    return { text: REPLIES.remote, askContact: true };
  }
  if (/(new mexico|\bnm\b|\bserve\b|where|located|based|service area)/.test(t) && !asksCost) {
    return { text: REPLIES.location, askContact: true };
  }
  if (/(cost|price|pricing|how much|\brates?\b|\bfees?\b|package|monthly)/.test(t)) {
    return { text: REPLIES.cost, askContact: true };
  }
  return { text: REPLIES.fallback, askContact: true };
}

async function sendToFormspree(payload: Record<string, string>) {
  const res = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Form service responded ${res.status}`);
}

const NEEDS: Need[] = ["Website", "Lead capture", "Ads + full system", "Not sure"];

const PRICING = [
  {
    name: "Launch Website",
    price: "$750 one-time",
    forWho: "For businesses with no website, or one that needs replacing.",
    features: [
      "Up to 5 pages, mobile-first",
      "Click-to-call, map, hours, contact/lead form",
      "Basic local SEO + Google Business Profile check",
      "2 revision rounds, live in 7–14 days after content",
      "Optional care plan: $79/month",
    ],
    cta: "Start with a website",
    need: "Website" as Need,
    featured: false,
  },
  {
    name: "Huginn Assist Lead Capture",
    price: "$500 setup + $297/month",
    forWho: "For businesses that get inquiries but answer too slowly.",
    features: [
      "AI assistant trained on your services, hours, pricing, FAQs",
      "Answers 24/7, guides visitors toward booking",
      "Captures name, phone, and email; instant notification to you",
      "Monthly tuning + simple lead report",
      "Month-to-month after the first 90 days",
    ],
    cta: "Capture more leads",
    need: "Lead capture" as Need,
    featured: false,
  },
  {
    name: "Growth System",
    price: "$1,250 setup + $697/month",
    forWho:
      "Ads bring customers in. Your site converts them. Huginn Assist captures every inquiry.",
    features: [
      "Everything in Lead Capture",
      "Website refresh or dedicated landing page",
      "Meta ads management: 1 lead campaign, local targeting",
      "Lead form and/or click-to-call, 3 ad creatives/month",
      "Lead tracking, monthly report + short results call",
      "Recommended ad budget: $750–$1,000/month, paid directly to Meta",
      "90-day initial term, then month-to-month",
    ],
    cta: "Build my growth system",
    need: "Ads + full system" as Need,
    featured: true,
  },
];

const FAQS = [
  {
    q: "Where do you work?",
    a: "I’m based in New Mexico and serve home-service businesses across the US remotely. Setup, ads, and support are all handled online and in writing.",
  },
  {
    q: "How fast can this be live?",
    a: "Websites in 7–14 days after I have your content. Lead capture typically within the first week. Ads launch in week two, after you approve everything paused.",
  },
  {
    q: "Do I have to sign a long contract?",
    a: "Lead Capture is month-to-month after 90 days. Growth System starts with 90 days so ads have time to prove themselves, then month-to-month.",
  },
  {
    q: "Who owns what?",
    a: "You own your domain, website, and ad account. If we stop working together, they stay yours.",
  },
  {
    q: "Do you guarantee leads?",
    a: "No honest person can. I guarantee the system is built, live, tracked, and reported honestly every month.",
  },
  {
    q: "What if the assistant doesn't know an answer?",
    a: "It's trained on your services and FAQs, and for anything outside that it captures the customer's details and passes the question to you instead of guessing.",
  },
  {
    q: "I'm not good with tech. What do I have to do?",
    a: "Answer my questions about your business, approve the site and ads, and reply to captured leads promptly. I handle the build and upkeep.",
  },
];

const inputClass =
  "w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500";
const primaryButton =
  "rounded-2xl bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-3 font-medium text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.03] hover:shadow-sky-400/30";

// Sample builds: generic concept homepages drawn in HTML/CSS. No real business
// names, cities, phone numbers or reviews. Always labeled as concept samples.
const SAMPLES = [
  {
    key: "landscaping",
    trade: "Landscaping",
    label: "Sample Landscaping Co.",
    headline: "Lawns, patios and seasonal cleanups",
    area: "Serving your area",
    services: ["Lawn care", "Patios and walkways", "Seasonal cleanup"],
    chat: "After hours? Our assistant takes your name, phone and job details.",
    ariaLabel: "Concept mockup of a sample landscaping company homepage",
    caption:
      "Sample landscaping company homepage — concept. Five-star reviews, services, service area, tap-to-call, and an instant quote form with AI after-hours capture.",
    frame: "border-emerald-500/30 bg-emerald-950",
    header: "bg-emerald-900",
    hero: "from-emerald-800 to-emerald-950",
    primary: "bg-emerald-400 text-emerald-950",
    secondary: "border border-emerald-300/50 text-emerald-100",
    chip: "bg-emerald-800/80 text-emerald-100",
    chatBox: "bg-emerald-900/80 border border-emerald-400/30 text-emerald-100",
    stars: "text-amber-300",
  },
  {
    key: "auto",
    trade: "Auto repair",
    label: "Sample Auto Repair",
    headline: "Brakes, oil changes and diagnostics",
    area: "Serving your area",
    services: ["Brakes", "Oil change", "Diagnostics"],
    chat: "After closing time? Our assistant takes your name, phone and vehicle details.",
    ariaLabel: "Concept mockup of a sample auto repair shop homepage",
    caption:
      "Sample auto repair shop homepage — concept. Services, hours, tap-to-call, and an AI assistant capturing name, phone, and vehicle details after closing time.",
    frame: "border-blue-400/30 bg-blue-950",
    header: "bg-blue-900",
    hero: "from-blue-800 to-blue-950",
    primary: "bg-orange-500 text-white",
    secondary: "border border-orange-300/60 text-orange-100",
    chip: "bg-blue-800/80 text-blue-100",
    chatBox: "bg-blue-900/80 border border-orange-400/30 text-blue-100",
    stars: "text-orange-300",
  },
] as const;

function SampleMock({ sample }: { sample: (typeof SAMPLES)[number] }) {
  return (
    <div
      role="img"
      aria-label={sample.ariaLabel}
      className={`relative overflow-hidden rounded-2xl border text-left ${sample.frame}`}
    >
      <div className={`flex items-center justify-between px-4 py-3 ${sample.header}`}>
        <span className="text-sm font-semibold text-white">{sample.label}</span>
        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
          Concept
        </span>
      </div>
      <div className={`bg-gradient-to-br px-4 py-6 ${sample.hero}`}>
        <p className="text-lg font-semibold leading-6 text-white">{sample.headline}</p>
        <p className="mt-1 text-xs text-white/70">{sample.area}</p>
        <p className={`mt-3 text-sm ${sample.stars}`}>
          ★★★★★{" "}
          <span className="text-xs text-white/70">Sample rating, part of the concept</span>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${sample.primary}`}>
            Call or text us
          </span>
          <span className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${sample.secondary}`}>
            Get a free quote
          </span>
        </div>
      </div>
      <div className="space-y-3 px-4 py-4">
        <div className="flex flex-wrap gap-2">
          {sample.services.map((s) => (
            <span key={s} className={`rounded-full px-3 py-1 text-xs ${sample.chip}`}>
              {s}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-7 rounded-md bg-white/10" />
          <div className="h-7 rounded-md bg-white/10" />
          <div className="col-span-2 h-7 rounded-md bg-white/10" />
        </div>
        <p className={`rounded-xl px-3 py-2 text-xs leading-5 ${sample.chatBox}`}>
          {sample.chat}
        </p>
      </div>
    </div>
  );
}

export default function Page() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi, I’m the Huginn Assist demo. Tap a question below or type your own.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadSending, setLeadSending] = useState(false);
  const [leadError, setLeadError] = useState("");
  const [leadForm, setLeadForm] = useState({
    name: "",
    business: "",
    phone: "",
    email: "",
  });

  const [contactForm, setContactForm] = useState({
    name: "",
    business: "",
    phone: "",
    email: "",
    need: "Not sure" as Need,
    message: "",
    gotcha: "",
  });
  const [contactStatus, setContactStatus] = useState<SendStatus>("idle");

  const chatRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLElement>(null);

  // Keep the newest chat message in view (scrolls the chat box only).
  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const pushReply = (userText: string) => {
    const reply = getReply(userText);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userText },
      { role: "assistant", text: reply.text },
    ]);
    if (reply.askContact) setShowLeadForm(true);
  };

  const handlePromptClick = (prompt: string) => {
    demoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    pushReply(prompt);
  };

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    pushReply(trimmed);
    setInputValue("");
  };

  const handleLeadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLeadForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLeadSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!leadForm.name.trim() || (!leadForm.email.trim() && !leadForm.phone.trim())) {
      setLeadError("Please add your name and an email or phone number.");
      return;
    }

    setLeadSending(true);
    setLeadError("");

    const chatMessage = messages
      .filter((m) => m.role === "user")
      .map((m) => m.text)
      .join("\n");

    try {
      await sendToFormspree({
        name: leadForm.name,
        business: leadForm.business,
        phone: leadForm.phone,
        email: leadForm.email,
        message: chatMessage || "(no chat message)",
        _subject: `New Huginn Assist demo lead: ${leadForm.business || leadForm.name}`,
        source: "Huginn Assist demo chat",
      });
    } catch {
      setLeadSending(false);
      setLeadError(
        `Something went wrong sending that. Please try again or email ${CONTACT_EMAIL}.`
      );
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        text: "Thanks — your details have been sent to Erick. He’ll reply within one business day.",
      },
    ]);
    setLeadSending(false);
    setLeadSubmitted(true);
    setShowLeadForm(false);
    setLeadForm({ name: "", business: "", phone: "", email: "" });
  };

  const handleContactChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (contactForm.gotcha) return; // spam trap
    if (!contactForm.name.trim() || !contactForm.email.trim()) return;

    setContactStatus("sending");
    try {
      await sendToFormspree({
        name: contactForm.name,
        business: contactForm.business,
        phone: contactForm.phone,
        email: contactForm.email,
        need: contactForm.need,
        message: contactForm.message || "(no message)",
        _subject: `New Huginn Assist inquiry: ${contactForm.business || contactForm.name}`,
        source: "Huginn Assist contact form",
      });
      setContactStatus("sent");
    } catch {
      setContactStatus("error");
    }
  };

  return (
    <main className="relative isolate min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      {/* Decorative background layers (pure CSS, defined in globals.css) */}
      <div aria-hidden="true" className="page-grid" />

      <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <a href="#top" className="flex items-center gap-3">
            <Image
              src="/huginn-logo.png"
              alt="Huginn Assist logo"
              width={36}
              height={36}
              className="rounded-lg"
              priority
            />
            <span className="text-lg font-semibold text-white">Huginn Assist</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#demo" className="hover:text-sky-300">Demo</a>
            <a href="#pricing" className="hover:text-sky-300">Pricing</a>
            <a href="#web-design" className="hover:text-sky-300">Web Design</a>
            <a href="#faq" className="hover:text-sky-300">FAQ</a>
                        <a href="/follow-up-system" className="hover:text-sky-300">Free course</a>
            <a href="sms:+15754899282" className="hover:text-sky-300">Text (575) 489-9282</a>
          </nav>

          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-4 py-2 text-sm font-medium text-white transition hover:scale-[1.03]"
          >
            Contact
          </a>
        </div>
        <nav
          aria-label="Main (mobile)"
          className="flex justify-center gap-5 border-t border-slate-800/60 px-6 py-2 text-xs text-slate-300 md:hidden"
        >
          <a href="#demo">Demo</a>
          <a href="#pricing">Pricing</a>
          <a href="#web-design">Web Design</a>
          <a href="#faq">FAQ</a>
          <a href="/follow-up-system">Free course</a>
          <a href="sms:+15754899282">Text me</a>
        </nav>
      </header>
      <section className="relative" id="top">
        <div aria-hidden="true
          
          " className="hero-glow" />
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-14 md:pb-20 md:pt-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-300">
              Huginn Assist — New Mexico · Serving the US
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
              Websites + AI lead capture for home-service businesses
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Never miss a lead. I build your website, run your Meta ads, and set up an AI assistant that answers customer questions and captures name, phone, and email 24/7 — so after-hours inquiries become booked jobs, not lost voicemails.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="#demo" className={primaryButton}>
                Try the live demo
              </a>
              <a
                href="#pricing"
                className="rounded-2xl border border-sky-400/30 bg-slate-900/60 px-6 py-3 font-medium text-sky-200 backdrop-blur transition hover:scale-[1.02] hover:border-sky-300"
              >
                See pricing
              </a>
            </div>

            <p className="mt-4 text-sm text-slate-400">
              Serving auto shops, landscapers, and home-service businesses across the US.
            </p>
          </div>
        </div>
      </section>

      <section
        ref={demoRef}
        className="mx-auto max-w-6xl scroll-mt-28 px-6 py-14 md:py-20"
        id="demo"
      >
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-300">
              Live demo
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white md:text-5xl">
              Ask it what your customers would ask.
            </h2>

            <ul className="mt-6 space-y-3 text-lg leading-8 text-slate-300">
              <li>Answers customer questions, day or night</li>
              <li>Guides visitors toward booking</li>
              <li>Captures name, phone, and email, and tells you right away</li>
            </ul>

            <p className="mt-8 text-slate-300">
              Tap a prompt or type your own:
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              {PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handlePromptClick(prompt)}
                  className="rounded-2xl border border-slate-700 bg-slate-900/40 px-4 py-2 text-left text-sm font-medium text-slate-100 transition hover:scale-[1.02] hover:border-sky-400 hover:bg-slate-800/60 hover:text-sky-300"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <p className="mt-8 text-sm text-sky-300">
              Interactive demo with prepared answers.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-r from-sky-500/20 to-violet-500/20 blur-3xl" />
            <div className="rounded-[2rem] bg-slate-950/90 p-5 shadow-[0_20px_80px_rgba(2,6,23,0.7)] backdrop-blur md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-sky-300">
                    Interactive demo
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    Huginn Assist
                  </h3>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                  Active
                </span>
              </div>

              <div
                ref={chatRef}
                aria-live="polite"
                className="h-[360px] overflow-y-auto rounded-3xl bg-gradient-to-b from-slate-900/80 to-slate-950 p-4 md:h-[420px]"
              >
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                          message.role === "user"
                            ? "bg-gradient-to-r from-sky-300 to-sky-400 text-slate-950 shadow-md shadow-sky-500/10"
                            : "bg-slate-900 text-slate-200"
                        }`}
                      >
                        {message.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  aria-label="Message the demo assistant"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSend();
                  }}
                  placeholder="Ask about pricing, services…"
                  className="w-full rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  className="rounded-2xl bg-gradient-to-r from-sky-400 to-violet-500 px-5 py-3 text-sm font-medium text-white transition hover:scale-[1.02]"
                >
                  Send
                </button>
              </div>

              {showLeadForm && !leadSubmitted && (
                <form
                  onSubmit={handleLeadSubmit}
                  className="mt-5 space-y-3 rounded-3xl bg-slate-900/70 p-4"
                >
                  <p className="text-sm font-medium text-sky-300">
                    Leave your details and Erick will reply
                  </p>

                  <input
                    type="text"
                    name="name"
                    aria-label="Your name"
                    value={leadForm.name}
                    onChange={handleLeadChange}
                    placeholder="Your name"
                    required
                    className={inputClass}
                  />
                  <input
                    type="text"
                    name="business"
                    aria-label="Business name"
                    value={leadForm.business}
                    onChange={handleLeadChange}
                    placeholder="Business name"
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    name="phone"
                    aria-label="Phone (for texting)"
                    value={leadForm.phone}
                    onChange={handleLeadChange}
                    placeholder="Phone (for texting)"
                    className={inputClass}
                  />
                  <input
                    type="email"
                    name="email"
                    aria-label="Email"
                    value={leadForm.email}
                    onChange={handleLeadChange}
                    placeholder="Email"
                    className={inputClass}
                  />

                  <button
                    type="submit"
                    disabled={leadSending}
                    className="w-full rounded-2xl bg-gradient-to-r from-sky-400 to-violet-500 px-4 py-3 text-sm font-medium text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {leadSending ? "Sending…" : "Send to Erick"}
                  </button>

                  {leadError ? (
                    <p className="text-xs text-rose-300" role="alert">
                      {leadError}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400">
                      Your details go only to Erick at Huginn Assist. No spam, no sharing.
                    </p>
                  )}
                </form>
              )}

              <p className="mt-4 text-sm text-slate-400">
                Interactive demo with prepared answers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl scroll-mt-28 px-6 py-14 md:py-20" id="samples">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold text-white md:text-5xl">
            Sample builds for your trade
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Concept homepages showing what I’d build for a shop like yours — reviews up front, tap-to-call, quote form, and the AI assistant catching after-hours inquiries. Labeled samples, not client sites — founding-client examples will replace these.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SAMPLES.map((sample) => (
            <div
              key={sample.key}
              className="flex flex-col rounded-[2rem] border border-slate-800 bg-slate-900/40 p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-white">{sample.trade}</h3>
                <span className="rounded-full border border-violet-400/40 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200">
                  Concept sample
                </span>
              </div>
              <SampleMock sample={sample} />
              <p className="mt-4 text-sm leading-6 text-slate-300">{sample.caption}</p>
            </div>
          ))}

          <div className="flex flex-col rounded-[2rem] border border-slate-800 bg-slate-900/40 p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-xl font-semibold text-white">Bragi Studio</h3>
              <span className="rounded-full border border-sky-400/40 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-200">
                My own shop
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center rounded-2xl border border-sky-400/30 bg-gradient-to-br from-sky-500/10 to-violet-500/10 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-sky-300">Live example</p>
              <p className="mt-3 text-lg leading-7 text-slate-200">
                A real one-page site, built and running.
              </p>
              <a
                href="https://bragistudio.netlify.app"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block w-fit rounded-2xl bg-slate-100 px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
              >
                View the Bragi Studio site
              </a>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Bragi Studio — my own shop. Live example of the design and the assistant answering customer questions and capturing contact details.
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-400">
          Client examples are coming with my founding clients.
        </p>
      </section>

      <section className="mx-auto max-w-6xl scroll-mt-28 px-6 py-14 md:py-20" id="pricing">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold text-white md:text-5xl">
            Simple pricing. No surprises.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Every package is built around your services, hours, and pricing. You own your website, domain, and ad account. Ad spend is paid by you directly to Meta — I never hold your ad money.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING.map((card) => (
            <div
              key={card.name}
              className={`flex flex-col rounded-[2rem] p-7 ${
                card.featured
                  ? "border border-sky-400/50 bg-gradient-to-br from-sky-500/10 to-violet-500/10 shadow-glow-sky"
                  : "border border-slate-800 bg-slate-900/40"
              }`}
            >
              {card.featured && (
                <span className="mb-3 w-fit rounded-full border border-sky-400/40 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-200">
                  Most complete
                </span>
              )}
              <h3 className="text-2xl font-semibold text-white">{card.name}</h3>
              <p className="mt-2 text-xl font-medium text-sky-300">{card.price}</p>
              <p className="mt-3 text-slate-300">{card.forWho}</p>

              <ul className="mt-5 flex-1 space-y-2 text-sm leading-6 text-slate-300">
                {card.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden="true" className="text-sky-300">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={() =>
                  setContactForm((prev) => ({ ...prev, need: card.need }))
                }
                className={`mt-7 block text-center ${
                  card.featured
                    ? primaryButton
                    : "rounded-2xl border border-sky-400/30 bg-slate-900/60 px-6 py-3 font-medium text-sky-200 transition hover:scale-[1.02] hover:border-sky-300"
                }`}
              >
                {card.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[2rem] border border-violet-400/30 bg-violet-500/10 p-7">
          <h3 className="text-2xl font-semibold text-white">
            Now taking 3 founding clients.
          </h3>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-200">
            Growth System at $750 setup + $497/month for your first 3 months (then $697/month), or a Launch Website for $500 — in exchange for honest feedback and a testimonial if you’re happy. Founding rate applies to your first 3 months; standard $697/month after that. No long contract — 90-day initial term, then month-to-month.
          </p>
          <a
            href="#contact"
            onClick={() =>
              setContactForm((prev) => ({ ...prev, need: "Not sure" }))
            }
            className={`mt-5 inline-block ${primaryButton}`}
          >
            Claim a founding spot
          </a>
        </div>

        <p className="mt-6 max-w-4xl text-sm leading-6 text-slate-400">
          50% of setup to start, 50% at launch. No guaranteed number of leads or sales — the guarantee is a system that is built, live, tracked, and honestly reported. You still close the jobs; Huginn Assist makes sure you never miss the inquiry.
        </p>
      </section>

      <section className="mx-auto max-w-6xl scroll-mt-28 px-6 py-14 md:py-20" id="web-design">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-300">
              Web Design
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
              Websites for home-service businesses
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              I redesign outdated or broken websites and build new ones for home-service businesses across the US — auto shops, landscapers, contractors, and more.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Redesigns of outdated or broken sites",
                "New sites for businesses without one",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-slate-900/40 p-6 text-slate-200"
                >
                  <p className="text-base leading-7">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-sky-500/10 to-violet-500/10 p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-sky-300">
              Example build
            </p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              Example build: Bragi Studio
            </h3>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              A one-page homepage for Bragi Studio, which turns customers’ pet photos into custom AI-made portraits in a choice of styles, with ordering through Etsy.
            </p>
            <p className="mt-3 text-base leading-7 text-slate-300">
              Example build: Bragi Studio — shows the design and the assistant answering customer questions and capturing contact details, the same setup I’d build for your shop.
            </p>
            <p className="mt-3 text-sm text-slate-400">
              Client examples are coming with my founding clients.
            </p>
            <a
              href="https://bragistudio.netlify.app"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-2xl bg-slate-100 px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
            >
              View the Bragi Studio site
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl scroll-mt-28 px-6 py-14 md:py-20" id="faq">
        <h2 className="text-3xl font-semibold text-white md:text-4xl">
          Common questions
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-5"
            >
              <summary className="cursor-pointer list-none text-lg font-medium text-white marker:content-none">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span aria-hidden="true" className="text-sky-300 transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 leading-7 text-slate-300">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-10 md:py-14">
        <div className="rounded-[2rem] bg-gradient-to-br from-sky-500/10 to-violet-500/10 p-8">
          <h2 className="text-3xl font-semibold text-white">Hi, I’m Erick.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            I build websites and AI lead-capture systems for home-service businesses across the US, from my base in New Mexico. Everything is done in writing — text, email, or form — so nothing gets lost and you always have a record. Prefer to text?{" "}
            <a
              href="sms:+15754899282"
              className="font-medium text-sky-300 underline underline-offset-4"
            >
              (575) 489-9282
            </a>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl scroll-mt-28 px-6 py-14 md:py-20" id="contact">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <h2 className="text-3xl font-semibold text-white md:text-5xl">
              Tell me about your business.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Prefer writing over phone calls? Same here. Send this form or email me — I reply within one business day.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-200">
              Prefer to text? Text me at{" "}
              <a
                href="sms:+15754899282"
                className="font-medium text-sky-300 underline underline-offset-4"
              >
                (575) 489-9282
              </a>{" "}
              — I reply within one business day.
            </p>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-block break-all text-xl font-medium text-sky-300 underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-3 text-slate-300">New Mexico</p>
            <p className="mt-1 text-slate-400">
              Serving home-service businesses across the US.
            </p>
            <a
              href="https://www.tiktok.com/@erick.automation"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm text-slate-400 underline underline-offset-4 hover:text-sky-300"
            >
              TikTok
            </a>
          </div>

          <div className="rounded-[2rem] bg-slate-900/50 p-6 md:p-8">
            {contactStatus === "sent" ? (
              <div role="status" className="py-8 text-center">
                <h3 className="text-2xl font-semibold text-white">
                  Thanks — I got your message.
                </h3>
                <p className="mt-3 text-slate-300">
                  I’ll reply within one business day. If it’s urgent, email {CONTACT_EMAIL}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1 block text-sm text-slate-300">
                      Name*
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      name="name"
                      required
                      value={contactForm.name}
                      onChange={handleContactChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-business" className="mb-1 block text-sm text-slate-300">
                      Business name
                    </label>
                    <input
                      id="c-business"
                      type="text"
                      name="business"
                      value={contactForm.business}
                      onChange={handleContactChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="mb-1 block text-sm text-slate-300">
                      Phone (for texting)
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      name="phone"
                      value={contactForm.phone}
                      onChange={handleContactChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1 block text-sm text-slate-300">
                      Email*
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      name="email"
                      required
                      value={contactForm.email}
                      onChange={handleContactChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-need" className="mb-1 block text-sm text-slate-300">
                    What do you need?
                  </label>
                  <select
                    id="c-need"
                    name="need"
                    value={contactForm.need}
                    onChange={handleContactChange}
                    className={inputClass}
                  >
                    {NEEDS.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="c-message" className="mb-1 block text-sm text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={4}
                    value={contactForm.message}
                    onChange={handleContactChange}
                    className={inputClass}
                  />
                </div>

                {/* Spam trap: hidden from people, filled in by bots. */}
                <input
                  type="text"
                  name="gotcha"
                  value={contactForm.gotcha}
                  onChange={handleContactChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <button
                  type="submit"
                  disabled={contactStatus === "sending"}
                  className={`w-full disabled:cursor-not-allowed disabled:opacity-60 ${primaryButton}`}
                >
                  {contactStatus === "sending" ? "Sending…" : "Send message"}
                </button>

                {contactStatus === "error" && (
                  <p className="text-sm text-rose-300" role="alert">
                    Something went wrong sending that. Please try again or email {CONTACT_EMAIL}.
                  </p>
                )}

                <p className="text-xs text-slate-400">
                  Your details go only to Erick at Huginn Assist. No spam, no sharing.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-slate-400">
        <div>© 2026 Huginn Assist · New Mexico · Serving home-service businesses across the US</div>
        <div className="mt-1">Contact: {CONTACT_EMAIL}</div>
        <p id="privacy" className="mx-auto mt-4 max-w-2xl px-6 text-xs leading-5 text-slate-400">
          Privacy: Details you send through this site go only to Erick at Huginn Assist. No spam, no sharing or selling. To have your details deleted, email {CONTACT_EMAIL}.
        </p>
      </footer>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
  title:
    "The Follow-Up System — Free 5-Email Mini-Course | Huginn Assist",
  description:
    "A free 5-email mini-course for home-service business owners: book more work from the customers you already have — missed calls, open quotes, past customers, and review asks.",
};

const CONTACT_EMAIL = "erick.madrid@huginnassist.com";

const primaryButton =
  "rounded-2xl bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-3 font-medium text-white shadow-lg shadow-sky-500/20 transition hover:scale-[1.03] hover:shadow-sky-400/30";

const LESSONS = [
  {
    day: "Email 1",
    title: "The missed call",
    text: "You're on a job when the phone rings — and the caller usually doesn't leave a message, they call the next shop. What to do in the first 5 minutes after you miss it, so the job stops going to whoever answered first.",
  },
  {
    day: "Email 2",
    title: "The quote that's still alive",
    text: "Most silent quotes aren't a no — they're a “not yet.” The one follow-up, sent within 48 hours, that makes deciding easy (with the exact wording to copy).",
  },
  {
    day: "Email 3",
    title: "The customers who already paid you",
    text: "Your cheapest jobs are already in your phone. A simple past-customer reactivation pass you can run in one evening — the play that fills slow and shoulder-season weeks without buying ads.",
  },
  {
    day: "Email 4",
    title: "The 2-minute review ask",
    text: "A happy customer refers you, the neighbor Googles you anyway — and your reviews decide the call. When to ask, the exact one-link ask, and how to reply so reviews compound.",
  },
  {
    day: "Email 5",
    title: "What if all of this just happened?",
    text: "How the four pieces fit together as one system that runs while you're on the tools — plus a straight answer on what it costs to have it built for you, founding-client pricing included.",
  },
];

export default function FollowUpSystemPage() {
  return (
    <main className="relative isolate min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <div aria-hidden="true" className="page-grid" />

      <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <a href="/" className="flex items-center gap-3">
            <Image
              src="/huginn-logo.png"
              alt="Huginn Assist logo"
              width={36}
              height={36}
              className="rounded-lg"
              priority
            />
            <span className="text-lg font-semibold text-white">
              Huginn Assist
            </span>
          </a>

          <nav
            aria-label="Main"
            className="hidden items-center gap-6 text-sm text-slate-300 md:flex"
          >
            <a href="/#demo" className="hover:text-sky-300">
              Demo
            </a>
            <a href="/#pricing" className="hover:text-sky-300">
              Pricing
            </a>
            <a href="/#faq" className="hover:text-sky-300">
              FAQ
            </a>
            <a href="sms:+15754899282" className="hover:text-sky-300">
              Text (575) 489-9282
            </a>
          </nav>

          <a
            href="/#contact"
            className="rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-4 py-2 text-sm font-medium text-white transition hover:scale-[1.03]"
          >
            Contact
          </a>
        </div>
      </header>

      <section className="relative">
        <div aria-hidden="true" className="hero-glow" />
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-14 md:pb-20 md:pt-20">
          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-sky-300">
                Free mini-course · For home-service owners
              </p>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                The Follow-Up System
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
                Five emails on booking more work from the customers you
                already have. Not more ads. Not more leads. The calls, quotes,
                and past customers that are already slipping through — caught.
              </p>

              <ul className="mt-8 space-y-3 text-lg leading-8 text-slate-300">
                <li>One short email a day, for 5 days</li>
                <li>One concrete action per email — most take under 10 minutes</li>
                <li>Exact wording you can copy for follow-ups and review asks</li>
                <li>Written for owners who are on the tools all day</li>
              </ul>

              <p className="mt-8 max-w-2xl leading-7 text-slate-400">
                No invented results, no guru story, no upsell maze. I&rsquo;m
                Erick — I build websites and AI lead-capture systems for
                home-service businesses, and this course is the follow-up
                system I set up for the shops I work with, written out so you
                can run it yourself.
              </p>
            </div>

            <div
              id="signup"
              className="rounded-[2rem] border border-sky-400/30 bg-slate-900/50 p-6 shadow-glow-sky md:p-8"
            >
              <p className="text-sm uppercase tracking-[0.25em] text-sky-300">
                Start today
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                Get the free course
              </h2>
              <p className="mt-3 leading-7 text-slate-300">
                First name and email — that&rsquo;s it. Confirm from your
                inbox and Email 1 (the missed call) comes first.
              </p>
              <div className="mt-6">
                <SignupForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold text-white md:text-5xl">
            What&rsquo;s in the 5 emails
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Every email answers one question: where is work you already earned
            a shot at quietly leaking away — and what&rsquo;s the smallest
            system that stops it?
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LESSONS.map((lesson) => (
            <div
              key={lesson.day}
              className="flex flex-col rounded-[2rem] border border-slate-800 bg-slate-900/40 p-7"
            >
              <p className="text-sm uppercase tracking-[0.25em] text-sky-300">
                {lesson.day}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-white">
                {lesson.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-300">{lesson.text}</p>
            </div>
          ))}

          <div className="flex flex-col justify-center rounded-[2rem] border border-violet-400/30 bg-violet-500/10 p-7">
            <h3 className="text-xl font-semibold text-white">
              Sound like your week?
            </h3>
            <p className="mt-3 leading-7 text-slate-200">
              Missed calls, quiet quotes, a slow season coming — the course is
              free, and it starts with counting the misses.
            </p>
            <a href="#signup" className={`mt-6 block text-center ${primaryButton}`}>
              Send me Email 1
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-10 md:py-14">
        <div className="rounded-[2rem] bg-gradient-to-br from-sky-500/10 to-violet-500/10 p-8">
          <h2 className="text-3xl font-semibold text-white">
            Hi, I&rsquo;m Erick.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            I build websites and AI lead-capture systems for home-service
            businesses across the US, from my base in New Mexico. Everything is
            done in writing — text, email, or form — so nothing gets lost and
            you always have a record. This course is the same follow-up advice
            I give every shop I talk to, whether they hire me or not.
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Prefer to skip the course and talk about having it built for you?
            I&rsquo;m taking 3 founding clients: the Growth System at $750
            setup + $497/month for your first 3 months (then $697/month), in
            exchange for honest feedback and a testimonial if you&rsquo;re
            happy.{" "}
            <a
              href="/#pricing"
              className="font-medium text-sky-300 underline underline-offset-4"
            >
              See the full pricing
            </a>{" "}
            — no guaranteed number of leads or sales, ever. The guarantee is a
            system that&rsquo;s built, live, tracked, and honestly reported.
          </p>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-slate-400">
        <div>
          © 2026 Huginn Assist · New Mexico · Serving home-service businesses
          across the US
        </div>
        <div className="mt-1">Contact: {CONTACT_EMAIL}</div>
        <p className="mx-auto mt-4 max-w-2xl px-6 text-xs leading-5 text-slate-400">
          Privacy: Details you send through this site go only to Erick at
          Huginn Assist. No spam, no sharing or selling. To have your details
          deleted, email {CONTACT_EMAIL}.
        </p>
      </footer>
    </main>
  );
}

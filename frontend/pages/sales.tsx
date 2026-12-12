import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { ArrowRight, AudioLines, Check, ChevronDown, CirclePlay, LockKeyhole, MessagesSquare, ScanText, TrendingUp } from "lucide-react";
import { PublicHeader, primaryClass } from "../components/FormUI";
import { scenarios, suggestedReply, transcript } from "../lib/scenarios";

const workflow = [
  { icon: ScanText, title: "Find the turning point", text: "Review an authorized transcript or recording. Check the exact quote behind a score instead of replaying the entire call." },
  { icon: MessagesSquare, title: "Rehearse a better reply", text: "Assign one moment to a rep. Read their response and give feedback before the next buyer raises the same concern." },
  { icon: TrendingUp, title: "Check the next call", text: "Compare the same skill for the same rep using the same scoring criteria. See what improved and what still needs work." },
];

const questions = [
  ["Who is this for?", "Managers, founders and reps selling high-value services. It works best when a buyer needs to weigh the cost, get approval or change how a team works."],
  ["What can I try for free?", "The interactive demo uses a fictional call. A free workspace lets you explore its full scorecard. Processing your own transcripts and recordings requires an activated paid pilot."],
  ["How are calls scored?", "Your team sets the skills, weights and examples of weak and strong responses. In activated pilots, AI scores observable behavior against those criteria. The free demo uses predefined examples and local wording checks. Check the supporting excerpts before you coach. A score is not a forecast of a sale."],
  ["What does a pilot cost?", "We agree on team size, call volume and a coaching goal, then confirm your price before invoicing. Requesting a quote is free. There is no automatic renewal."],
  ["Who can see my calls?", "Reps see their own calls and assigned practice. Managers can review calls across their workspace. Only share conversations you have permission to process."],
];

export default function SalesPage() {
  const [moment, setMoment] = useState<typeof scenarios[number]>(scenarios[0]);
  const moments = [scenarios[2], scenarios[0], scenarios[1]];
  const title = "RevenueCoach | Sales call coaching for high-ticket teams";
  const description = "See how a sales rep handles a price objection, practice a better reply and draft a follow-up. No signup needed.";
  return (
    <div className="bg-white">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="https://revenue-coach-ai.pages.dev/sales-call.webp" />
        <link rel="canonical" href="https://revenue-coach-ai.pages.dev/" />
        <link rel="preload" as="image" href="/sales-call.webp" />
      </Head>
      <PublicHeader />
      <main>
        <section className="call-hero">
          <div className="mx-auto max-w-7xl px-5">
            <div className="call-intro">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#403ccb]"><AudioLines size={21} aria-hidden /> High-ticket sales coaching</p>
              <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl lg:text-6xl xl:text-[68px]">
                Ask before<br />you <span className="text-[#504be8]">discount.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-[#37395e] lg:text-lg lg:leading-8">
                A buyer says the price is too high. What does your rep say next? Review the exchange, practice a better question and check the next call.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 lg:gap-x-6">
                <Link className={primaryClass + " min-h-12 px-4 lg:px-6"} href="/demo"><CirclePlay size={19} aria-hidden />Try a sample call</Link>
                <Link href="/pilot" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">Pilot details <ArrowRight size={16} aria-hidden /></Link>
              </div>
              <p className="mt-3 flex items-center gap-2 text-xs font-medium text-[#454765]"><Check size={16} aria-hidden />Free · No signup or recording needed</p>
            </div>
          </div>
        </section>

        <section id="demo" aria-label="Sample call review">
          <div className="bg-[#100d44] text-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-2 px-5 py-4">
              <h2 className="flex items-center gap-3 text-sm font-semibold"><AudioLines size={22} className="text-[#64e5cb]" aria-hidden />Sample call review</h2>
              <div role="group" aria-label="Call timeline" className="grid w-full grid-cols-3 gap-2 sm:gap-4 md:w-auto md:flex-1">
                {moments.map(scene => (
                  <button key={scene.id} onClick={() => setMoment(scene)} aria-pressed={scene.id === moment.id}
                    className="flex min-h-12 flex-1 flex-col items-start gap-1 border-t-2 border-white/25 pt-2 text-left text-xs font-semibold text-[#d5dbff] hover:border-white aria-pressed:border-[#64e5cb] aria-pressed:text-[#64e5cb] sm:flex-row sm:items-center sm:gap-3 sm:pt-0 sm:text-sm">
                    <span className="text-xs font-medium tabular-nums">{transcript[scene.line][0]}</span>
                    {scene.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div aria-live="polite" className="mx-auto grid max-w-7xl items-start gap-8 px-5 py-10 md:grid-cols-2 lg:gap-16 lg:py-14">
            <div>
              <p className="mb-4 text-sm font-semibold text-[#4542ce]">Buyer · {transcript[moment.line][0]}</p>
              <h3 className="max-w-lg text-2xl font-bold leading-tight sm:text-3xl">&ldquo;{transcript[moment.line][2]}&rdquo;</h3>
              <p className="mt-5 text-sm leading-6 text-[#525475]">Rep · {transcript[moment.line+1][0]} &nbsp; &ldquo;{transcript[moment.line+1][2]}&rdquo;</p>
            </div>
            <div className="border-l-4 border-[#20aa91] pl-5 sm:pl-8">
              <h3 className="text-sm font-semibold text-[#087363]">{moment.id === "discovery" ? "Keep this question" : "Try asking instead"}</h3>
              <p className="mt-3 text-xl font-bold">&ldquo;{suggestedReply(moment)}&rdquo;</p>
              <p className="mt-3 max-w-lg text-sm leading-6 text-[#525475]">{moment.note}</p>
              <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#403ccb] hover:underline" href={"/demo?moment=" + moment.id}>Rehearse this moment <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </div>
        </section>

        <section id="workflow" className="bg-[#f5f7fd]">
          <div className="mx-auto max-w-7xl px-5 py-14 lg:py-20">
            <h2 className="text-3xl font-bold sm:text-4xl">From the recording to your next one-on-one</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {workflow.map(({ icon: Icon, title, text }, index) => (
                <li key={title} className="border-t border-[#ced3eb] pt-5">
                  <div className="flex items-center justify-between text-[#4845cf]"><Icon aria-hidden /><span className="text-sm font-semibold">0{index + 1}</span></div>
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#525475]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="playbook" className="mx-auto grid max-w-7xl gap-8 border-b border-[#dfe4ff] px-5 py-14 md:grid-cols-[2fr_3fr] lg:py-20">
          <div>
            <p className="text-sm font-semibold text-[#403ccb]">Sales psychology playbook</p>
            <h2 className="mt-4 max-w-sm text-3xl font-bold sm:text-4xl">What’s behind the hesitation?</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#525475]">Treat a concern as a question to explore. Use the buyer’s own words to decide where to go next.</p>
          </div>
          <div className="divide-y divide-[#dfe4ff] border-y border-[#dfe4ff]">
            {moments.map(scene => <details className="group" key={scene.id} open={scene.id === "discovery"}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-5 font-semibold">
                {scene.principle} <ChevronDown className="shrink-0 group-open:rotate-180" size={18} aria-hidden />
              </summary>
              <div className="space-y-3 pb-5 text-sm leading-6 text-[#525475]">
                <p>{scene.takeaway}</p>
                <p><strong>Listen for:</strong> &ldquo;{transcript[scene.line][2]}&rdquo;</p>
                <p><strong>After the call:</strong> {scene.check}</p>
                <Link href={"/demo?moment=" + scene.id} className="inline-flex items-center gap-2 font-semibold text-[#403ccb]">Practice: {scene.label} <ArrowRight size={16} aria-hidden /></Link>
              </div>
            </details>)}
          </div>
        </section>

        <section id="who-it-helps" className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[2fr_3fr] lg:py-20">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Before you start</h2>
            <Link className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#403ccb] hover:underline" href="/privacy"><LockKeyhole size={16} aria-hidden />Data handling and privacy</Link>
          </div>
          <div className="divide-y divide-[#dfe4ff] border-y border-[#dfe4ff]">
            {questions.map(([q, a]) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-5 font-semibold focus-visible:outline-indigo-600">{q}<ChevronDown className="shrink-0 group-open:rotate-180" size={18} aria-hidden /></summary>
                <p className="pb-6 pr-5 text-sm leading-7 text-[#525475]">{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="bg-[#0e0a43] text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-12">
            <div><h2 className="text-2xl font-bold sm:text-3xl">What should your reps try next?</h2>
              <p className="mt-3 text-sm leading-6 text-[#d9dcff]">Pick one skill for a 30-day team pilot. Agree on scope and price before you pay.</p>
            </div>
            <Link href="/pilot" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#090044] hover:bg-[#e6eaff]">Request a quote <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-7xl flex-wrap gap-6 px-5 py-8 text-sm font-medium">
        <strong className="mr-auto italic text-[#504be8]">RevenueCoach</strong>
        <Link href="/demo">Demo</Link><Link href="/signup">Free workspace</Link><Link href="/login">Sign in</Link><Link href="/privacy">Privacy</Link>
      </footer>
    </div>
  );
}

SalesPage.noAppShell = true;

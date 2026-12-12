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
  ["How are calls scored?", "Your team sets the skills, weights and examples of weak and strong responses. AI scores observable behavior against those criteria. Check the supporting excerpts before you coach. A score is not a forecast of a sale."],
  ["What does a pilot cost?", "We agree on team size, call volume and a coaching goal, then confirm your price before invoicing. Requesting a quote is free. There is no automatic renewal."],
  ["Who can see my calls?", "Reps see their own calls and assigned practice. Managers can review calls across their workspace. Only share conversations you have permission to process."],
];

export default function SalesPage() {
  const price = scenarios[0];
  const title = "RevenueCoach | Sales call coaching for high-ticket teams";
  const description = "Find where a sales conversation stalled, practice a better reply and check the next call. Try a sample call without signing up.";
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
              <p className="flex items-center gap-2 text-sm font-semibold text-[#403ccb]"><AudioLines size={21} aria-hidden /> AI sales call coaching</p>
              <h1 className="mt-5 text-4xl font-extrabold sm:text-5xl lg:text-6xl xl:text-[68px]">
                Find out where<br />your deals <span className="text-[#504be8]">stall.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-[#37395e] lg:text-lg lg:leading-8">
                RevenueCoach shows your team the moment a sales call went off track, what to ask instead and whether the rep tried it on the next call.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link className={primaryClass + " min-h-12 px-6"} href="/demo"><CirclePlay size={19} aria-hidden />Try a sample call</Link>
                <Link href="/pilot" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">Pilot pricing <ArrowRight size={16} aria-hidden /></Link>
              </div>
              <p className="mt-3 flex items-center gap-2 text-xs font-medium text-[#454765]"><Check size={16} aria-hidden />No signup or recording needed</p>
            </div>
          </div>
        </section>

        <section id="demo" className="mx-auto grid max-w-7xl items-start gap-8 px-5 py-12 md:grid-cols-2 lg:gap-16 lg:py-16">
          <div>
            <p className="mb-4 text-sm font-semibold text-[#4542ce]">Sample call · 00:51</p>
            <h2 className="max-w-lg text-3xl font-bold leading-tight sm:text-4xl">&ldquo;{transcript[price.line][2]}&rdquo;</h2>
            <p className="mt-5 text-sm leading-6 text-[#525475]">The rep replies: &ldquo;{transcript[price.line + 1][2]}&rdquo;</p>
          </div>
          <div className="border-l-4 border-[#20aa91] pl-5 sm:pl-8">
            <h3 className="text-sm font-semibold text-[#087363]">Try asking instead</h3>
            <p className="mt-3 text-xl font-bold">&ldquo;{suggestedReply(price)}&rdquo;</p>
            <p className="mt-3 max-w-lg text-sm leading-6 text-[#525475]">The buyer might be comparing two different offers. Learn what they expected before giving up margin.</p>
            <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#403ccb] hover:underline" href="/demo">See how the buyer responds <ArrowRight size={16} aria-hidden /></Link>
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

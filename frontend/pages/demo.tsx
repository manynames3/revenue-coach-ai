import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, RotateCcw, Target } from "lucide-react";
import { PublicHeader, primaryClass, secondaryClass } from "../components/FormUI";
import { scenarios, suggestedReply, transcript } from "../lib/scenarios";
import { useAuth } from "../components/AuthContext";
import { useRouter } from "next/router";
import PracticeReply from "../components/PracticeReply";
import RecoveryDraft from "../components/RecoveryDraft";

export default function Demo() {
  const router = useRouter();
  const [write, setWrite] = useState(true);
  const [round, setRound] = useState(0);
  const [current, setCurrent] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [practiced, setPracticed] = useState<number[]>([]);
  const prompt = useRef<HTMLHeadingElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const scene = scenarios[current];
  const answer = choice === null ? null : scene.options[choice];
  const next = scenarios.findIndex((_, index) => !practiced.includes(index));
  const completed = next === -1;
  useEffect(() => {
    const requested = scenarios.findIndex(item => item.id === router.query.moment);
    if (requested !== -1) setCurrent(requested);
  }, [router.query.moment]);

  function select(index: number, focus = false) {
    setCurrent(index);
    if (router.query.moment !== scenarios[index].id) {
      void router.replace({ pathname: "/demo", query: { moment: scenarios[index].id } }, undefined, { shallow: true, scroll: false });
    }
    setRound(value => value + 1);
    setChoice(null);
    if (focus) requestAnimationFrame(() => prompt.current?.focus());
  }

  function markPracticed() {
    if (!practiced.includes(current)) setPracticed([...practiced, current]);
  }

  function advance() {
    if (completed) setPracticed([]);
    select(completed ? 0 : next, true);
  }

  function respond(index: number) {
    setChoice(index);
    markPracticed();
    requestAnimationFrame(() => result.current?.focus());
  }

  return (
    <>
      <Head>
        <title>Practice a sales call | RevenueCoach</title>
        <meta name="description" content="Write or choose a reply to a fictional buyer, compare it with the original conversation and draft a follow-up." />
      </Head>
      <PublicHeader />
      <main className="mx-auto max-w-6xl px-5 py-8 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-[#403ccb]">
          <p>Interactive demo · Fictional discovery call</p>
          <p aria-live="polite">{practiced.length} of {scenarios.length} practiced</p>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">What would you say next?</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#525475]">A buyer wants to shorten a six-week onboarding process. You’re discussing whether your service is worth the investment.</p>
        <div role="group" aria-label="Practice moment" className="mt-6 flex flex-wrap gap-2">
          {scenarios.map((item, index) => (
            <button key={item.id} onClick={() => { if (index !== current) select(index); }} aria-pressed={current === index}
              className={"inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold " +
                (index === current ? "bg-[#4844d4] text-white" : "border border-[#cbd2f7] bg-white hover:border-[#4844d4]")}>
              {practiced.includes(index) && <CheckCircle2 size={16} aria-label="Practiced" />}{item.label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid overflow-hidden rounded-lg border border-[#dfe4ff] bg-white lg:grid-cols-[1.25fr_1fr]">
          <section className="p-5 sm:p-8">
            <p className="text-sm font-semibold text-[#087363]">Buyer · {transcript[scene.line][0]}</p>
            <h2 ref={prompt} tabIndex={-1} className="mt-3 scroll-mt-8 text-2xl font-bold leading-snug outline-none">&ldquo;{transcript[scene.line][2]}&rdquo;</h2>
            <div className="mt-5 flex flex-wrap gap-1 border-b border-[#dfe4ff]" role="group" aria-label="Practice format">
              {["Write a reply", "Choose a reply"].map((label, i) =>
                <button key={label} className="border-b-2 border-transparent px-2 py-3 text-sm font-semibold aria-pressed:border-[#4844d4] aria-pressed:text-[#403ccb]"
                  aria-pressed={write === (i === 0)} onClick={() => setWrite(i === 0)}>{label}</button>)}
            </div>
            <div hidden={!write}>
              <PracticeReply key={scene.id + round} scene={scene} onPracticed={markPracticed} complete={completed} onNext={advance} />
            </div>
            {!write && (answer ? (
              <div ref={result} tabIndex={-1} className="mt-6 scroll-mt-8 space-y-4 outline-none">
                <div>
                  <h3 className="text-xs font-semibold text-[#525475]">Your reply</h3>
                  <p className="mt-1 text-sm leading-6">{answer.reply}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-[#087363]">Possible buyer response</h3>
                  <p className="mt-1 font-semibold">&ldquo;{answer.buyer}&rdquo;</p>
                </div>
                <div className="border-l-4 border-[#20aa91] pl-4">
                  <h3 className="font-bold">{"recommended" in answer ? "What worked" : "What to reconsider"}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#454765]">{answer.feedback}</p>
                  {!("recommended" in answer) && <p className="mt-2 text-sm leading-6"><strong>Try asking:</strong> {suggestedReply(scene)}</p>}
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button onClick={() => select(current, true)} className={secondaryClass}><RotateCcw size={16} aria-hidden />Try again</button>
                  <button className={primaryClass} onClick={advance}>{completed ? "Restart practice" : "Next moment"} <ArrowRight size={16} aria-hidden /></button>
                </div>
              </div>
            ) : (
              <fieldset className="mt-6 space-y-3">
                <legend className="sr-only">Choose your reply</legend>
                {scene.options.map((option, index) => (
                  <button key={option.reply} onClick={() => respond(index)}
                    className="flex w-full items-center gap-3 rounded-lg border border-[#cbd2f7] px-4 py-3 text-left text-sm font-medium leading-6 hover:border-[#4844d4] hover:bg-[#f5f7ff]">
                    <span className="font-bold text-[#4844d4]">{String.fromCharCode(65 + index)}</span>
                    {option.reply}
                  </button>
                ))}
              </fieldset>
            ))}
            {!write && <p className="mt-5 text-xs leading-5 text-[#525475]">Scripted choices don't change the sample score.</p>}
          </section>
          <section className="bg-[#100d44] p-5 text-white sm:p-8">
            <h2 className="text-sm font-semibold text-[#b9c5ff]">Original scorecard · {scene.skill}</h2>
            <div className="mt-3 flex items-center gap-4">
              <p><strong className="text-3xl">{scene.score}</strong><span className="text-sm text-[#c1cbff]"> / 100</span></p>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/20" aria-hidden>
                <div className="h-full rounded-full bg-[#64e5cb]" style={{width: scene.score + "%"}} />
              </div>
            </div>
            <p className="mt-6 text-xs font-semibold text-[#b9c5ff]">Original rep reply · {transcript[scene.line + 1][0]}</p>
            <blockquote className="mt-2 text-sm leading-6">&ldquo;{transcript[scene.line + 1][2]}&rdquo;</blockquote>
            <h3 className="mt-6 text-lg font-bold">{scene.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#d6dcff]">{scene.note}</p>
            <details className="mt-4 text-sm">
              <summary className="cursor-pointer py-2 font-semibold">Why {scene.score} out of 100?</summary>
              <p className="my-2 text-xs leading-5 text-[#ccd3ff]">Illustrative points for the original exchange, not a rating of your reply.</p>
              {scene.rationale.map(([label, points, max]) => <div key={label} className="flex justify-between gap-4 border-b border-white/20 py-2">
                <p>{label}</p><strong className="shrink-0">{points} / {max}</strong>
              </div>)}
            </details>
            <h3 className="mt-6 flex items-center gap-2 border-t border-white/20 pt-5 text-sm font-semibold text-[#64e5cb]"><Target size={18} aria-hidden />Next-call check</h3>
            <p className="mt-2 text-sm leading-6">{scene.check}</p>
          </section>
        </div>
        <details className="group mt-4 border-b border-[#cbd2f7]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-semibold">
            Deal recovery: draft a follow-up <ChevronDown size={18} className="shrink-0 group-open:rotate-180" aria-hidden />
          </summary>
          <div className="grid gap-6 pb-6 md:grid-cols-2">
            <div><h2 className="font-bold">{scene.principle}</h2><p className="mt-3 text-sm leading-7 text-[#525475]">{scene.takeaway}</p></div>
            <RecoveryDraft key={scene.id} subject={scene.subject} body={scene.followUp} />
          </div>
        </details>
        <details className="group mt-1 border-b border-[#cbd2f7]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-sm font-semibold">
            Full sample transcript and scoring notes <ChevronDown size={18} className="shrink-0 group-open:rotate-180" aria-hidden />
          </summary>
          <ol className="space-y-1">
            {transcript.map(([time, speaker, words], i) => (
              <li key={time} className={"grid gap-x-4 px-3 py-2 text-sm leading-6 sm:grid-cols-[8rem_1fr] " +
                (i === scene.line || i === scene.line + 1 ? "bg-[#e3e7ff]" : "")}>
                <strong>{time} · {speaker}</strong>{words}
              </li>
            ))}
          </ol>
          <p className="my-5 max-w-3xl text-sm leading-6 text-[#525475]">These illustrative ratings were set in advance. Each measures one behavior on a 0–100 scale, not the odds of closing. A low rating means the rep missed the behavior; a high rating means the conversation shows clear evidence of it.</p>
        </details>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <div><h2 className="text-xl font-bold">{completed ? "Three moments practiced" : "Take this call into a free workspace"}</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-[#525475]">Review the full sample scorecard and assign a drill. Your own calls require a paid pilot.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className={primaryClass} href={user ? "/welcome" : "/signup"}>{user ? "Open workspace" : "Create free workspace"} <ArrowRight size={16} aria-hidden /></Link>
            <Link className={secondaryClass} href="/pilot">Request a quote</Link>
          </div>
        </div>
      </main>
    </>
  );
}

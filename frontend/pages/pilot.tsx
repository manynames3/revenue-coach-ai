import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { api, jsonBody } from "../lib/api";
import { Field, inputClass, Notice, primaryClass, PublicHeader } from "../components/FormUI";

type Offer = { days: number; price_usd: number | null; billing: string; support_email: string; includes: string[] };

export default function Pilot() {
  const [offer, setOffer] = useState<Offer | null>(null);
  const [form, setForm] = useState({ name: "", email: "", company: "", team_size: "", goal: "" });
  const [attempt, setAttempt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    setError("");
    api<Offer>("/pilots/offer", { signal: controller.signal }).then(setOffer).catch(() => {
      if (!controller.signal.aborted) setError("We couldn't load pilot pricing. Retry to enable your request.");
    });
    return () => controller.abort();
  }, [attempt]);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!offer || busy) return;
    const request = { name: form.name.trim(), email: form.email.trim(), company: form.company.trim(),
      team_size: Number(form.team_size), goal: form.goal.trim() };
    if (!request.name || !request.company || request.goal.length < 10) {
      setError("Include your name, company and a coaching goal of at least 10 characters.");
      return;
    }
    setBusy(true); setError("");
    try { const result = await api<{ message: string }>("/pilots", jsonBody(request)); setConfirmation(result.message); }
    catch (err) { setError(err instanceof Error && !(err instanceof TypeError) ? err.message : "We couldn't confirm your request. Check your connection and try again."); }
    finally { setBusy(false); }
  }
  return <><Head><title>Start a paid coaching pilot | RevenueCoach</title></Head><PublicHeader />
    <main className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-2">
      <div><p className="text-xs font-semibold uppercase text-[#1684ff]">30-day paid pilot</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight">Pick one sales habit to change in 30 days.</h1>
        <p className="mt-5 text-base leading-8 text-[#5a5886]">For example, how often does your team ask about a price objection before offering a discount? Start with a few calls, practice the question and compare later conversations against the same criteria.</p>
        <p className="mt-6 text-xl font-bold">{offer?.price_usd !== null && offer?.price_usd !== undefined ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(offer.price_usd) + " per pilot" : "A team-specific quote before you commit"}</p>
        <p className="mt-2 text-sm leading-6 text-[#5a5886]">Your quote depends on team size and call volume. Confirm the number of calls, data policy and start date before invoicing. No charge today or automatic renewal.</p>
        <ul className="mt-6 space-y-3">{(offer?.includes || ["Team workspace and rubric setup", "Source-backed call scorecards", "Practice assignments and manager reviews", "End-of-pilot review"]).map((item) =>
          <li key={item} className="flex gap-3 text-sm leading-6"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />{item}</li>)}</ul>
        <h2 className="mt-7 font-bold">Example 30-day plan</h2>
        <ol className="mt-3 space-y-3 text-sm leading-6 text-[#525475]">
          <li><strong>Week 1:</strong> Define what a good response sounds like. Count how often reps clarify price concerns before offering a concession.</li>
          <li><strong>Weeks 2 and 3:</strong> Assign short practice exercises and review the replies together.</li>
          <li><strong>Week 4:</strong> Check later calls against the same criteria. Review changes alongside reported outcomes, without assuming one caused the other.</li>
        </ol>
      </div>
      <section className="rounded-lg border border-[#dfe4ff] bg-white p-6">
        <h2 className="mb-3 text-xl font-bold">{confirmation ? "Request received" : "Request a pilot quote"}</h2>
        {!confirmation && <p className="mb-3 text-sm leading-6 text-[#525475]">We’ll use your work email to discuss scope. Real call processing is off until your pilot is approved and activated.</p>}
        {!offer && !error && <p role="status" className="text-sm">Checking pilot details...</p>}
        {!offer && error && <><Notice message={error} /><button className="mt-2 py-2 text-sm font-semibold underline" onClick={() => setAttempt(attempt + 1)}>Retry pricing</button></>}
        {confirmation ? <Notice success message={confirmation} /> : <form onSubmit={submit} className="mt-5 space-y-4">
          <Field label="Your name"><input required maxLength={100} className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="Work email"><input required type="email" maxLength={254} className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <Field label="Company"><input required maxLength={100} className={inputClass} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></Field>
          <Field label="Number of reps"><input required type="number" min={1} max={500} className={inputClass} value={form.team_size} onChange={(e) => setForm({ ...form, team_size: e.target.value })} /></Field>
          <Field label="What do you need to improve?"><textarea required minLength={10} maxLength={2000} rows={4} className={inputClass} value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} /></Field>
          <p className="text-xs leading-5 text-[#5a5886]">Your details will be used to discuss this request. Leave out transcripts and sensitive information. <Link className="underline" href="/privacy">Data and privacy</Link></p>
          {offer && <Notice message={error} />}
          <button disabled={busy || !offer} className={primaryClass + " w-full"}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}Request my quote</button>
        </form>}
        {confirmation && <Link href="/demo" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#403ccb]">Practice with a sample call <ArrowRight size={16} aria-hidden /></Link>}
      </section>
    </main></>;
}

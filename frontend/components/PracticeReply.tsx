import { useState } from "react";
import { ArrowRight, CheckCircle2, Circle, RotateCcw } from "lucide-react";
import { type Scene, reviewReply } from "../lib/scenarios";
import { Field, inputClass, primaryClass, secondaryClass } from "./FormUI";

type Review = ReturnType<typeof reviewReply>;

export default function PracticeReply({ scene, onPracticed, onNext, complete }: {
  scene: Scene; onPracticed: () => void; onNext: () => void; complete: boolean;
}) {
  const [draft, setDraft] = useState("");
  const [first, setFirst] = useState<Review>();
  const [review, setReview] = useState<Review>();
  const [previous, setPrevious] = useState<Review>();
  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (draft.trim().length < 5) return;
    setReview(reviewReply(scene, draft, !!first));
    onPracticed();
  }
  function retry() {
    setPrevious(review);
    setReview(undefined);
  }
  function anotherTurn() {
    setFirst(review);
    setPrevious(undefined);
    setReview(undefined);
    setDraft("");
  }
  return (
    <div className="mt-5 space-y-4">
      {first && <div className="space-y-2 border-l-2 border-[#20aa91] pl-4 text-sm leading-6">
        <p><strong>You:</strong> {first.reply}</p>
        <p><strong>Buyer:</strong> {first.buyer}</p>
      </div>}
      {!review ? (
        <form onSubmit={submit} className="space-y-3">
          <Field label={first ? "Your follow-up question" : "Your reply"}>
            <textarea required minLength={5} maxLength={500} rows={3} value={draft} spellCheck={false}
              onChange={e => setDraft(e.target.value)} className={inputClass}
              placeholder="What would you ask the buyer?" />
          </Field>
          <button disabled={draft.trim().length < 5} className={primaryClass}>Check my reply <ArrowRight size={16} aria-hidden /></button>
        </form>
      ) : (
        <div aria-live="polite" className="space-y-4 text-sm leading-6">
          <p><strong>You:</strong> {review.reply}</p>
          <p className="text-base"><strong className="block text-sm text-[#087363]">Possible buyer response</strong>{review.buyer}</p>
          <ul className="space-y-2 border-y border-[#dfe4ff] py-4">
            {review.checks.map(({ label, met }, index) => {
              const Icon = met ? CheckCircle2 : Circle;
              const changed = previous && previous.checks[index].met !== met;
              return <li key={label} className="flex items-start gap-2">
                <Icon size={17} className={"mt-1 shrink-0 " + (met ? "text-[#087363]" : "text-[#767797]")} aria-hidden />
                <span><span className="sr-only">{met ? "Matched: " : "Not matched: "}</span>{label}
                  {changed && <strong className="ml-2 text-xs">{met ? "New this try" : "Missed this try"}</strong>}
                </span>
              </li>;
            })}
          </ul>
          <p>{review.feedback}</p>
          {!review.recommended && <p><strong>Try asking:</strong> {review.example}</p>}
          {previous && <details><summary className="cursor-pointer font-semibold">Previous reply</summary><p>{previous.reply}</p></details>}
          <div className="flex flex-wrap gap-2">
            <button className={secondaryClass} onClick={retry}><RotateCcw size={16} aria-hidden />Try again</button>
            {review.recommended && !first
              ? <button className={primaryClass} onClick={anotherTurn}>Continue conversation <ArrowRight size={16} aria-hidden /></button>
              : <button className={primaryClass} onClick={onNext}>{complete ? "Restart practice" : "Next moment"} <ArrowRight size={16} aria-hidden /></button>}
          </div>
        </div>
      )}
      <p className="text-xs leading-5 text-[#525475]">Local wording checks and scripted buyer replies, not AI scoring. Phrasing can be missed. Use fictional details only.</p>
    </div>
  );
}

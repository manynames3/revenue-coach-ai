import { useState } from "react";
import { Clipboard, RotateCcw } from "lucide-react";
import { Field, inputClass, secondaryClass } from "./FormUI";

export default function RecoveryDraft({ body, subject }: { body: string; subject?: string }) {
  const [draft, setDraft] = useState(body);
  const [title, setTitle] = useState(subject ?? "");
  const [status, setStatus] = useState("");
  const email = subject !== undefined;
  async function copy() {
    try {
      await navigator.clipboard.writeText(email ? "Subject: " + title.trim() + "\n\n" + draft.trim() : draft.trim());
      setStatus("Copied");
    } catch {
      setStatus("Clipboard unavailable. Select the draft to copy it.");
    }
  }
  return (
    <div className="space-y-3">
      {email && <Field label="Subject"><input className={inputClass} value={title}
        onChange={e => { setTitle(e.target.value); setStatus(""); }} /></Field>}
      <Field label={email ? "Email draft" : "SMS draft"}>
        <textarea rows={email ? 6 : 4} className={inputClass + " leading-6"} value={draft}
          onChange={e => { setDraft(e.target.value); setStatus(""); }} />
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <button className={secondaryClass} disabled={!draft.trim() || (email && !title.trim())} onClick={copy}>
          <Clipboard size={16} aria-hidden />Copy {email ? "email" : "SMS"}
        </button>
        <button title="Restore original draft" aria-label="Restore original draft" className="p-3 disabled:opacity-40"
          disabled={draft === body && title === (subject ?? "")}
          onClick={() => { setDraft(body); setTitle(subject ?? ""); setStatus(""); }}>
          <RotateCcw size={16} aria-hidden />
        </button>
        <span role="status" className="text-sm font-semibold text-[#087363]">{status}</span>
      </div>
      <p className="text-xs leading-5 text-[#525475]">Review before sharing. Edits stay here until you leave this view. Nothing is sent.</p>
    </div>
  );
}

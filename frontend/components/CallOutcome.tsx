import { useState } from "react";
import { api, jsonBody } from "../lib/api";
import { Notice, secondaryClass } from "./FormUI";
import type { Call } from "../types";

const options = ["open", "won", "lost"];
export default function CallOutcome({ call }: { call: Call }) {
  const [saved, setSaved] = useState(call.outcome);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const legacy = saved && !options.includes(saved);
  async function record(value: string | null) {
    if (value === saved || pending) return;
    if (legacy && !window.confirm("Replace the existing outcome note with this result?")) return;
    setPending(true);
    setError("");
    try {
      await api("/calls/" + encodeURIComponent(call.id) + "/outcome", jsonBody({ previous: saved, outcome: value }, "PATCH"));
      setSaved(value);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Outcome not saved.");
    } finally { setPending(false); }
  }
  return <section className="flex flex-wrap items-center justify-between gap-4">
    <div>
      <h2 className="font-bold">Deal outcome</h2>
      <p className="mt-1 text-xs text-[#525475]">{call.is_sample ? "Sample only. Excluded from team results." : "Mark one call per deal. Other calls should stay unmarked."}</p>
      {legacy && <p className="mt-2 text-sm">Existing note: {saved}</p>}
    </div>
    <div role="group" aria-label="Deal outcome" className="flex flex-wrap items-center gap-2">
      {options.map(value => <button key={value} disabled={pending} aria-pressed={saved === value}
        className={secondaryClass + " capitalize aria-pressed:border-indigo-700 aria-pressed:bg-indigo-100"}
        onClick={() => record(value)}>{value}</button>)}
      {saved && <button className="p-2 text-sm underline" disabled={pending} onClick={() => record(null)}>Clear</button>}
    </div>
    <Notice message={error} />
  </section>;
}

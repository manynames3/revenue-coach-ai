import { useState } from "react";
import { api, jsonBody } from "../lib/api";
import { Field, inputClass, Notice, secondaryClass } from "./FormUI";

type Code = { code: string; expires_at: string };

export default function RecoveryCode() {
  const [result, setResult] = useState<Code | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function generate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setError("");
    try {
      const current_password = new FormData(form).get("current_password");
      form.reset();
      setResult(await api<Code>("/auth/recovery-code", jsonBody({ current_password })));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate a code.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="max-w-2xl space-y-4 border-t border-[#dfe4ff] pt-6">
      <h2 className="text-lg font-bold">Single-use recovery code</h2>
      {result ? <>
        <p role="status" className="text-sm leading-6">Store this code in your password manager. It won't be shown again and expires on {new Date(result.expires_at).toLocaleDateString()}.</p>
        <code className="block select-all break-all rounded-md bg-white p-4 text-sm">{result.code}</code>
        <button className={secondaryClass} onClick={() => setResult(null)}>I've saved it</button>
      </> : (
        <form onSubmit={generate} className="space-y-4">
          <p className="text-sm leading-6 text-[#5a5886]">Keep a backup way to reset your password without email. Generating a code replaces any previous code or reset link. Changing your password invalidates it.</p>
          <Field label="Confirm your password">
            <input type="password" required name="current_password" maxLength={128} autoComplete="current-password" className={inputClass} />
          </Field>
          <Notice message={error} />
          <button disabled={busy} className={secondaryClass}>{busy ? "Generating..." : "Generate recovery code"}</button>
        </form>
      )}
    </section>
  );
}

import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Field, inputClass, Notice, primaryClass, PublicHeader } from "../components/FormUI";
import { api, jsonBody } from "../lib/api";
import { useFragmentToken } from "../lib/useFragmentToken";

export default function PasswordRecovery() {
  const token = useFragmentToken();
  const [code, setCode] = useState("");
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [byEmail, setByEmail] = useState(false);
  const requestEmail = !token && byEmail && emailEnabled;
  useEffect(() => {
    api<{ email_enabled: boolean }>("/auth/recovery-options")
      .then(options => setEmailEnabled(options.email_enabled))
      .catch(() => setEmailEnabled(false));
  }, []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const result = await api<{ message: string }>("/auth/" + (requestEmail ? "forgot-password" : "reset-password"),
        jsonBody(requestEmail ? { email } : { token: token || code.trim(), password }));
      setMessage(result.message); setPassword(""); setCode("");
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to recover your account."); }
    finally { setBusy(false); }
  }
  return <><Head><title>Recover your account | RevenueCoach</title><meta name="referrer" content="no-referrer" /></Head><PublicHeader />
    <main className="mx-auto max-w-lg space-y-5 px-5 py-12"><h1 className="text-3xl font-bold">{token ? "Set a new password" : "Recover your account"}</h1>
      <Notice message={error} /><Notice success message={message} />
      {!message && <form onSubmit={submit} className="space-y-5">
        {requestEmail ? (
          <Field label="Account email"><input type="email" required maxLength={254} autoComplete="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        ) : <>
          {!token && <>
            <p className="text-sm leading-6 text-[#525475]">Use the single-use code you saved in Account under Privacy. If you're still signed in on another device, you can generate a new one there with your current password.</p>
            <Field label="Recovery code"><input type="password" required minLength={20} maxLength={100} autoComplete="off" className={inputClass} value={code} onChange={e => setCode(e.target.value)} /></Field>
          </>}
          <Field label="New password (at least 12 characters)"><input type="password" required minLength={12} maxLength={128} autoComplete="new-password" className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
        </>}
        <button disabled={busy} className={primaryClass}>{requestEmail ? "Request recovery link" : "Update password"}</button>
        {!token && emailEnabled && <button type="button" disabled={busy} className="block text-sm font-semibold underline"
          onClick={() => { setError(""); setByEmail(!byEmail); setCode(""); setPassword(""); }}>
          {requestEmail ? "Use a recovery code" : "Request a link by email"}
        </button>}
      </form>}
      <Link href="/login" className="inline-block text-sm font-semibold text-[#3d42ff]">Return to sign in</Link>
    </main></>;
}

import Head from "next/head";
import { PublicHeader } from "../components/FormUI";

export default function Privacy() {
  return <><Head><title>Conversation data and privacy | RevenueCoach</title></Head><PublicHeader />
    <main className="mx-auto max-w-3xl space-y-7 px-5 py-12">
      <h1 className="text-3xl font-bold">Conversation data and privacy</h1>
      <section><h2 className="text-lg font-bold">Free practice and private workspaces</h2>
        <p className="mt-2 text-sm leading-7 text-[#5a5886]">The public demo uses a fictional call. It checks typed replies in your browser and does not submit them to the server. Use fictional details. A signed-in workspace stores your account, sample scorecards, assignments, practice submissions, outcomes and reviews. Do not add customer information to a sample workspace.</p>
      </section>
      <section><h2 className="text-lg font-bold">Where data goes</h2>
        <p className="mt-2 text-sm leading-7 text-[#5a5886]">Cloudflare Pages serves the site and forwards API requests to AWS. Neon hosts the PostgreSQL database. Google Fonts provides the typeface. In activated pilots, authorized audio goes to Amazon S3 and Amazon Transcribe. The scoring integration sends transcript segments and your configured offer context to Z.AI. Real call processing is disabled in the free workspace.</p>
      </section>
      <section><h2 className="text-lg font-bold">Account recovery</h2>
        <p className="mt-2 text-sm leading-7 text-[#5a5886]">Generate a single-use code under Account → Privacy while signed in. Store it in a password manager. Only its hash is saved on the server. A new code or password invalidates the previous code. Email recovery is not active in the sample deployment.</p>
      </section>
      <section><h2 className="text-lg font-bold">Who has access</h2><p className="mt-2 text-sm leading-7 text-[#5a5886]">Managers can review their workspace's calls, settings, and coaching. Reps can access their own calls and assigned practice. Team invitations expire and are single-use. Workspace operators maintain the application and its data services.</p></section>
      <section><h2 className="text-lg font-bold">Retention and deletion</h2><p className="mt-2 text-sm leading-7 text-[#5a5886]">Managers can delete individual calls and configure conversation retention. Automatic deletion requires scheduled maintenance, which is not active in the sample deployment. Confirm the cleanup schedule before sharing customer data in a pilot. Cleanup covers expired conversations, scorecards, linked coaching and audio artifacts. Hosting backups follow a separate retention policy.</p></section>
      <section><h2 className="text-lg font-bold">Contact-detail redaction</h2><p className="mt-2 text-sm leading-7 text-[#5a5886]">When enabled, redaction removes detected email addresses, phone numbers, and long account/card-like numbers from stored text and coaching. It is pattern-based and does not guarantee removal of names or every type of personal information. Authorized raw audio is processed before its text can be redacted; audio artifacts are removed after redacted transcription completes.</p></section>
      <section><h2 className="text-lg font-bold">Permission and review</h2><p className="mt-2 text-sm leading-7 text-[#5a5886]">Only submit conversations you are authorized to process. Consent confirmation records your acknowledgement; it does not determine which permissions your situation requires. Verified excerpts support the scorecard, while coaching interpretations and follow-up drafts still need human review.</p></section>
      <section><h2 className="text-lg font-bold">Pilot requests</h2><p className="mt-2 text-sm leading-7 text-[#5a5886]">Pilot contact information is recorded for scoping and invoicing. No payment information is collected through the request form. Confirm the operator's privacy terms, subprocessors, backup retention, and contact route before sharing production customer data.</p></section>
    </main></>;
}

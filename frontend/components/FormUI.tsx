import { useState, useRef, type ReactNode } from "react";
import Link from "next/link";
import { useAuth } from "./AuthContext";
import { ArrowRight, LineChart, Menu, X } from "lucide-react";

export const inputClass = "w-full rounded-md border border-[#cbd2f7] bg-white px-3 py-2.5 text-sm text-[#090044] disabled:bg-[#f6f8ff]";
export const primaryClass = "inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#090044] px-5 py-2 text-sm font-semibold text-white hover:bg-[#211967] disabled:cursor-not-allowed disabled:opacity-50";
export const secondaryClass = "inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#cbd2f7] px-4 py-2 text-sm font-semibold text-[#312f61] hover:bg-[#f6f8ff] disabled:opacity-50";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="mb-2 block text-sm font-semibold text-[#312f61]">{label}</span>{children}</label>;
}

export function Notice({ message, success = false }: { message: string; success?: boolean }) {
  if (!message) return null;
  return <p role={success ? "status" : "alert"} className={"rounded-md border p-3 text-sm leading-6 " +
    (success ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-800")}>{message}</p>;
}

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { user } = useAuth();
  return (
    <header className="border-b border-[#dfe4ff] bg-white" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 lg:min-h-20">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold italic text-[#504be8] sm:text-2xl">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#5659f6] text-white"><LineChart size={20} aria-hidden /></span>
          RevenueCoach
        </Link>
        <button ref={toggle} aria-label={open ? "Close menu" : "Open menu"} aria-controls="website-nav"
          aria-expanded={open} className="p-2.5 lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="website-nav" aria-label="Website" onClick={() => setOpen(false)}
          className={(open ? "flex" : "hidden") + " w-full flex-col gap-1 text-sm font-semibold lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-4 xl:gap-7"}>
          <Link className="py-3 hover:underline" href="/#workflow">How it works</Link>
          <Link className="py-3 hover:underline" href="/#playbook">Playbook</Link>
          <Link className="py-3 hover:underline" href="/demo">Interactive demo</Link>
          <Link className="py-3 hover:underline" href="/privacy">Data &amp; privacy</Link>
          <Link className="py-3 hover:underline lg:ml-6" href={user ? "/dashboard" : "/login"}>{user ? "Dashboard" : "Sign in"}</Link>
          <Link href="/pilot" className={primaryClass}>Request a quote <ArrowRight size={16} aria-hidden /></Link>
        </nav>
      </div>
    </header>
  );
}

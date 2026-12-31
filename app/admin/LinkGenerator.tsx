"use client";

import { Copy, Link2, MessageSquareText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { C, F, invitation as inv } from "../data";
import { cleanName, displayName, guestLink, MAX_NAME, PREFIXES } from "../guest";

const label = "mb-1.5 block text-sm font-medium";
const field = "w-full rounded-lg px-3.5 py-3 text-base outline-none focus:ring-2 focus:ring-[#C7A24B]/60";
const fieldStyle = { background: "#fff", border: "1px solid rgba(150, 118, 50, 0.3)", color: C.ink };

const buildMessage = (name: string, link: string) => `Dear ${name} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${inv.groom} & ${inv.bride}`;

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // the clipboard API is missing on http:// and in some in-app browsers
    const area = Object.assign(document.createElement("textarea"), { value: text });
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

export default function LinkGenerator() {
  const [prefix, setPrefix] = useState("mr");
  const [guest, setGuest] = useState("");
  const [link, setLink] = useState("");
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const name = displayName(prefix, guest);
  const message = link ? buildMessage(name, link) : "";

  const generate = (e: React.FormEvent) => {
    e.preventDefault();
    if (cleanName(guest)) setLink(guestLink(window.location.origin, prefix, guest));
  };

  const copy = async (text: string, done: string) => {
    const ok = await copyText(text);
    setToast(ok ? done : "Could not copy. Please select the text and copy it.");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2500);
  };

  const copyBtn =
    "inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <main className="mx-auto w-full max-w-xl px-5 py-10 sm:py-16" style={{ fontFamily: F.sans, color: C.ink }}>
      <header className="mb-8 text-center">
        <p className="mb-2 text-xl" style={{ fontFamily: F.deco, color: C.bronze }}>
          {inv.bride} &amp; {inv.groom}
        </p>
        <h1 className="text-lg font-semibold">Invitation Link Generator</h1>
      </header>

      <form onSubmit={generate} className="rounded-2xl p-5 sm:p-7" style={{ background: C.card, border: "1px solid rgba(199,162,75,0.4)" }}>
        <label htmlFor="prefix" className={label}>
          Select Prefix
        </label>
        {/* changing either field clears the link, so an outdated one can never be copied */}
        <select
          id="prefix"
          value={prefix}
          onChange={(e) => {
            setPrefix(e.target.value);
            setLink("");
          }}
          className={`${field} mb-5`}
          style={fieldStyle}
        >
          {PREFIXES.map((p) => (
            <option key={p.label} value={p.code}>
              {p.label}
            </option>
          ))}
        </select>

        <label htmlFor="guest" className={label}>
          Guest Name
        </label>
        <input
          id="guest"
          type="text"
          required
          maxLength={MAX_NAME}
          autoComplete="off"
          placeholder="e.g. Sanjaya"
          value={guest}
          onChange={(e) => {
            setGuest(e.target.value);
            setLink("");
          }}
          className={field}
          style={fieldStyle}
        />

        <p className="mt-4 min-h-6 text-sm">
          {name && (
            <>
              Greeting: <strong data-testid="greeting">Dear {name} ❤️</strong>
            </>
          )}
        </p>

        <button
          type="submit"
          disabled={!name}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          style={{ background: C.bronze, color: C.cream }}
        >
          <Link2 className="h-4 w-4" aria-hidden /> Generate Link
        </button>
      </form>

      <section className="mt-5 rounded-2xl p-5 sm:p-7" style={{ background: C.card, border: "1px solid rgba(199,162,75,0.4)" }}>
        <h2 className={label}>Generated Link</h2>
        <p className="mb-5 break-all rounded-lg px-3.5 py-3 text-sm" style={{ background: "rgba(216, 190, 132, 0.16)" }}>
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: C.bronzeDark }}>
              {link}
            </a>
          ) : (
            "Enter a guest name, then click Generate Link."
          )}
        </p>

        {message && (
          <>
            <h2 className={label}>Message Preview</h2>
            <p className="mb-5 whitespace-pre-wrap break-words rounded-lg px-3.5 py-3 text-sm leading-relaxed" style={{ background: "rgba(216, 190, 132, 0.16)" }}>
              {message}
            </p>
          </>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" disabled={!link} onClick={() => copy(link, "Link copied!")} className={copyBtn} style={{ border: `1px solid ${C.bronze}`, color: C.bronze }}>
            <Copy className="h-4 w-4" aria-hidden /> Copy Link Only
          </button>
          <button type="button" disabled={!link} onClick={() => copy(message, "Message copied!")} className={copyBtn} style={{ background: C.gold, color: C.bronzeDark }}>
            <MessageSquareText className="h-4 w-4" aria-hidden /> Copy Full Message
          </button>
        </div>
      </section>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center px-5" role="status">
        {toast && (
          <span className="rounded-full px-5 py-2.5 text-sm shadow-lg" style={{ background: C.bronzeDark, color: C.cream }}>
            {toast}
          </span>
        )}
      </div>
    </main>
  );
}

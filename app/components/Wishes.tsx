"use client";

import { Heart, Send } from "lucide-react";
import { useState } from "react";
import { C, F, invitation as inv } from "../data";
import { SUBMIT_ERROR, submitEntry } from "../submit";
import { Reveal, SectionTitle } from "./ui";

const label = "mb-1.5 block text-[0.68rem] uppercase tracking-[0.18em]";
const input = "w-full px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A24B]/60";
const inputStyle = { fontFamily: F.body, background: C.bg, border: "1px solid rgba(199, 162, 75, 0.45)", borderRadius: 10, color: C.ink };

/** Wishes go privately to the couple's spreadsheet and are never shown on the site. */
export default function Wishes() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setStatus((await submitEntry({ type: "wish", name, message })) ? "sent" : "error");
  };

  return (
    <section id="wishes" className="mx-auto max-w-xl px-6 py-16 sm:px-7 sm:py-24">
      <SectionTitle eyebrow="With love" first="SEND YOUR" accent="WISHES" />
      <Reveal>
        <form
          onSubmit={submit}
          className="rounded-[22px] px-6 py-9 sm:px-12 sm:py-12"
          style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)", boxShadow: "0 30px 60px -40px rgba(70,40,30,0.4)" }}
        >
          {status === "sent" ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center" role="status">
              <Heart className="h-9 w-9 fill-current" style={{ color: C.gold }} aria-hidden />
              <p style={{ fontFamily: F.script, color: C.bronze, fontSize: "2.2rem", lineHeight: 1 }}>Thank you</p>
              <p style={{ color: C.muted }}>
                Your wishes have been sent to {inv.bride} &amp; {inv.groom}.
              </p>
            </div>
          ) : (
            <>
              <label htmlFor="wish-name" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                Your name
              </label>
              <input id="wish-name" type="text" required maxLength={120} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className={`${input} mb-5`} style={inputStyle} />

              <label htmlFor="wish-message" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                Your wishes
              </label>
              <textarea
                id="wish-message"
                required
                rows={5}
                maxLength={1000}
                placeholder="Write your wishes for the couple"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${input} mb-5 block resize-y`}
                style={inputStyle}
              />

              {status === "error" && (
                <p className="mb-4 text-center text-sm" style={{ color: "#a0453a" }} role="alert">
                  {SUBMIT_ERROR}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[0.8rem] font-semibold uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60"
                style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#94732A,#6E5219)", color: C.cream, boxShadow: "0 14px 30px -12px rgba(110,82,25,0.55)" }}
              >
                <Send className="h-3.5 w-3.5" aria-hidden />
                {status === "sending" ? "Sending…" : "Send our wishes"}
              </button>
            </>
          )}
        </form>
      </Reveal>
    </section>
  );
}

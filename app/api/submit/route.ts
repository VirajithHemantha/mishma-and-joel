import { invitation } from "../../data";

// Forwards RSVPs and wishes to the Google Apps Script web app, which writes them to the spreadsheet.
// Paste the web app URL (ends in /exec) here after deploying google-apps-script/Code.gs.
const SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || "";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  if (!SCRIPT_URL) {
    console.error("SCRIPT_URL is not set, so RSVPs and wishes cannot be saved.");
    return fail(503, "Not connected yet");
  }
  const body = await req.json().catch(() => null);
  const name = text(body?.name, 120);
  if (!name) return fail(400, "Name is required");

  let payload;
  if (body.type === "rsvp" && typeof body.attending === "boolean") {
    const guests = Math.min(invitation.maxGuests, Math.max(1, Math.floor(Number(body.guests)) || 1));
    payload = { type: "rsvp", name, attending: body.attending, guests: body.attending ? guests : 0 };
  } else if (body.type === "wish" && text(body.message, 1000)) {
    payload = { type: "wish", name, message: text(body.message, 1000) };
  } else {
    return fail(400, "Invalid submission");
  }

  try {
    const res = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(25_000),
    });
    // Apps Script answers 200 even for its own error pages, so only trust an explicit ok
    const result = await res.json();
    if (result?.ok !== true) throw new Error(result?.error || "Unexpected response");
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Saving to Google Sheets failed:", err);
    return fail(502, "Could not save");
  }
}

export const maxDuration = 30;

type Submission =
  | { type: "rsvp"; name: string; attending: boolean; guests: number }
  | { type: "wish"; name: string; message: string };

/** Resolves to true only once the entry has been saved to the spreadsheet. */
export async function submitEntry(entry: Submission) {
  try {
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export const SUBMIT_ERROR = "Sorry, we could not send this right now. Please try again in a moment.";

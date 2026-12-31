// All invitation content lives here — edit this file to personalise the template.

export const C = {
  bg: "#FBF8F1",
  ink: "#463C2C",
  bronze: "#7A5A1E",
  bronzeDark: "#5C4213",
  champagne: "#B8934A",
  gold: "#C7A24B",
  goldLight: "#D8BE84",
  muted: "#7D7363",
  card: "#FFFDF8",
  cream: "#F6EFDD",
};

export const F = {
  body: 'var(--font-sn-body), "Cormorant Garamond", Georgia, serif',
  script: 'var(--font-mea), "Mea Culpa", cursive',
  sans: 'var(--font-montserrat), "Montserrat", sans-serif',
  deco: 'var(--font-cinzel-decorative), "Cinzel Decorative", serif',
  serif: 'var(--font-serif), "Playfair Display", serif',
  marcellus: 'var(--font-marcellus), "Marcellus", serif',
};

const details = {
  bride: "Mishma",
  groom: "Joel",
  initials: ["M", "J"] as const,
  parents: ["Mr. & Mrs. Balaraman", "Mr. & Mrs. Walter Jayaseelan"],
  verse: { text: "What therefore God has joined together, let no man separate", ref: "Mark 10:9" },

  // ISO date-time with Sri Lanka offset: drives the countdown
  weddingStart: "2027-01-27T17:00:00+05:30",
  // the countdown runs to the ceremony; dateShort is the reception date in the save-the-date panel
  dateLong: "Wednesday, 27th January 2027",
  dateShort: "30 . 01 . 27",
  rsvpBy: "RSVP by 15th January 2027",
  contacts: [
    { name: "Joel Raj", phone: "075-1773179" },
    { name: "Mishma", phone: "076-5285896" },
  ],
  maxGuests: 4,

  // Photos (set to null to show the "Your photo" placeholder)
  heroPhoto: "/b.jpeg" as string | null,

  // `end` is only used for calendar entries; the invitation does not state finishing times
  events: [
    {
      icon: "rings",
      title: "HOLY MATRIMONY",
      date: "Wednesday, 27th January 2027",
      time: "5.00 PM",
      start: "2027-01-27T17:00:00+05:30",
      end: "2027-01-27T19:00:00+05:30",
      venue: "Jesus Lives Evangelical International Ministry",
      address: "No. 401, Aluthmawatha Road, Colombo 15",
      showMap: false,
    },
    {
      icon: "utensils",
      title: "RECEPTION",
      date: "Saturday, 30th January 2027",
      time: "From 7.00 PM onwards",
      start: "2027-01-30T19:00:00+05:30",
      end: "2027-01-30T23:00:00+05:30",
      venue: "Clover Banquets & Resorts",
      address: "No. 322/5, Gonawala, Biyagama Road, Kelaniya",
      showMap: true,
    },
  ],
};

// guests are mainly invited to the reception, so it is featured across the invitation
export const invitation = { ...details, reception: details.events[1] };

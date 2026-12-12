// The shape of our data. Think of these as Java POJOs/records.
// Fields marked "optional" are still strings (empty = not provided),
// which keeps forms and storage simple: no null/undefined to handle.

export type Scene = {
  id: string;
  number: string;       // "12A" - text, because scene numbers can contain letters
  heading: string;      // optional, e.g. "INT. KITCHEN - DAY"
  description: string;
  time: string;         // 24h "HH:MM", as produced by <input type="time">
};

export type CastMember = {
  id: string;
  name: string;
  character: string;
  callTime: string;     // 24h "HH:MM"
  note: string;         // optional, e.g. "Needs wig fitting"
};

export type CallSheet = {
  title: string;        // production name
  dayLabel: string;     // optional, e.g. "Day 3 of 12"
  date: string;         // "YYYY-MM-DD"
  location: string;     // place name, e.g. "Riverside Studio"
  address: string;      // optional street address, used for the Maps link
  generalCall: string;  // "HH:MM"
  hospital: string;     // optional, nearest hospital
  notes: string;        // optional general notes
  scenes: Scene[];
  cast: CastMember[];
};

export const emptySheet = (): CallSheet => ({
  title: "",
  dayLabel: "",
  date: "",
  location: "",
  address: "",
  generalCall: "",
  hospital: "",
  notes: "",
  scenes: [],
  cast: [],
});
import { z } from "zod";

const RECIPIENT = "ned@nohara.me";

export const DATES = [
  { id: "2026-12-30", weekday: "Mittwoch", label: "30. Dezember" },
  { id: "2027-01-01", weekday: "Freitag", label: "1. Januar" },
  { id: "2027-01-02", weekday: "Samstag", label: "2. Januar" },
  { id: "2027-01-03", weekday: "Sonntag", label: "3. Januar" },
] as const;

const time = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Bitte trag „von“ und „bis“ ein.");

const slotSchema = z
  .object({
    date: z.enum(["2026-12-30", "2027-01-01", "2027-01-02", "2027-01-03"]),
    from: time,
    to: time,
  })
  .refine((slot) => slot.from < slot.to, {
    message: "„Bis“ muss später sein als „von“.",
    path: ["to"],
  });

export const replySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Bitte trag deinen Namen ein.")
    .max(80, "Der Name ist zu lang.")
    .regex(/^[^\r\n]*$/, "Bitte trag deinen Namen in einer Zeile ein."),
  slots: z
    .array(slotSchema)
    .min(1, "Bitte wähl mindestens einen Tag aus.")
    .max(DATES.length)
    .refine(
      (slots) => new Set(slots.map((s) => s.date)).size === slots.length,
      "Jeder Tag darf nur einmal vorkommen."
    ),
  message: z.string().trim().max(1000, "Die Nachricht ist zu lang."),
});

export type Reply = z.infer<typeof replySchema>;

/** Newlines in a mailto link have to be CRLF, otherwise some apps drop them. */
export function mailtoLink({ name, slots, message }: Reply) {
  const days = DATES.flatMap((date) => {
    const slot = slots.find((s) => s.date === date.id);
    return slot
      ? [`${date.weekday}, ${date.label}: ${slot.from} bis ${slot.to} Uhr`]
      : [];
  });
  const body = [
    "Hallo Ned,",
    "",
    "an diesen Tagen kann ich:",
    "",
    ...days,
    ...(message ? ["", ...message.split(/\r?\n/)] : []),
    "",
    name,
  ].join("\r\n");

  return `mailto:${RECIPIENT}?subject=${encodeURIComponent(
    `Sonnenfänger löten: ${name}`
  )}&body=${encodeURIComponent(body)}`;
}

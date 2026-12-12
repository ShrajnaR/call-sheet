import type { CallSheet } from "../types";
import { Field } from "./Field";

type Props = {
  sheet: CallSheet;
  onChange: (next: CallSheet) => void;
};

export function ShootDayForm({ sheet, onChange }: Props) {
  const set = (patch: Partial<CallSheet>) => onChange({ ...sheet, ...patch });

  return (
    <section className="card">
      <h2>Shoot day</h2>
      <div className="grid">
        <Field
          label="Production title"
          value={sheet.title}
          placeholder="Night Train"
          onChange={(v) => set({ title: v })}
        />
        <Field
          label="Day label (optional)"
          value={sheet.dayLabel}
          placeholder="Day 3 of 12"
          onChange={(v) => set({ dayLabel: v })}
        />
        <Field
          label="Date"
          type="date"
          value={sheet.date}
          onChange={(v) => set({ date: v })}
        />
        <Field
          label="General call time"
          type="time"
          value={sheet.generalCall}
          onChange={(v) => set({ generalCall: v })}
        />
        <Field
          label="Location"
          value={sheet.location}
          placeholder="Riverside Studio"
          onChange={(v) => set({ location: v })}
        />
        <Field
          label="Address (optional)"
          value={sheet.address}
          placeholder="12 Harbour Road"
          onChange={(v) => set({ address: v })}
        />
        <div className="span-2">
          <Field
            label="Nearest hospital (optional)"
            value={sheet.hospital}
            placeholder="City General Hospital, 2 km"
            onChange={(v) => set({ hospital: v })}
          />
        </div>
      </div>
      <Field
        label="Notes (optional)"
        multiline
        value={sheet.notes}
        placeholder="Parking, meals, safety reminders"
        onChange={(v) => set({ notes: v })}
      />
    </section>
  );
}
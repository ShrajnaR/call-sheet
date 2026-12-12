import { useState } from "react";
import type { CallSheet, CastMember } from "../types";
import { newId } from "../id";
import { parseCast } from "../parser";
import type { ParsedCast } from "../parser";
import { Field } from "./Field";
import { ImportDialog } from "./ImportDialog";

const PLACEHOLDER = [
  "Anjana Menon as Devika - 6:00 AM",
  "Thomas Kurian (Appachan) - 9:00 AM - Silver wig fitting",
].join("\n");

const describeCast = (member: ParsedCast) => ({
  time: member.callTime,
  title: member.name,
  detail: [member.character && `as ${member.character}`, member.note]
    .filter(Boolean)
    .join(" · "),
});

type Props = {
  sheet: CallSheet;
  onChange: (next: CallSheet) => void;
};

export function CastEditor({ sheet, onChange }: Props) {
  const [importing, setImporting] = useState(false);
  const setCast = (cast: CastMember[]) => onChange({ ...sheet, cast });

  const add = () =>
    setCast([
      ...sheet.cast,
      { id: newId(), name: "", character: "", callTime: "", note: "" },
    ]);

  const addParsed = (items: ParsedCast[]) => {
    setCast([...sheet.cast, ...items.map((item) => ({ ...item, id: newId() }))]);
    setImporting(false);
  };

  const patch = (id: string, change: Partial<CastMember>) =>
    setCast(sheet.cast.map((c) => (c.id === id ? { ...c, ...change } : c)));

  const remove = (id: string) => setCast(sheet.cast.filter((c) => c.id !== id));

  return (
    <section className="card">
      <div className="section-head">
        <h2>Cast ({sheet.cast.length})</h2>
        <div className="head-actions">
          <button
            type="button"
            className="btn-secondary small"
            onClick={() => setImporting(true)}
          >
            Paste list
          </button>
          <button type="button" className="btn" onClick={add}>
            + Add cast
          </button>
        </div>
      </div>
      {sheet.cast.length === 0 && (
        <p className="empty">No cast yet. Add the first one or paste a list.</p>
      )}
      {sheet.cast.map((member, index) => (
        <div className="item" key={member.id}>
          <div className="item-head">
            <span className="item-title">{member.name || `Cast member ${index + 1}`}</span>
            <button
              type="button"
              className="btn-link danger"
              aria-label={`Remove ${member.name || `cast member ${index + 1}`}`}
              onClick={() => remove(member.id)}
            >
              Remove
            </button>
          </div>
          <div className="grid">
            <Field
              label="Name"
              value={member.name}
              placeholder="Anjana Menon"
              onChange={(v) => patch(member.id, { name: v })}
            />
            <Field
              label="Character"
              value={member.character}
              placeholder="Devika"
              onChange={(v) => patch(member.id, { character: v })}
            />
            <Field
              label="Call time"
              type="time"
              value={member.callTime}
              onChange={(v) => patch(member.id, { callTime: v })}
            />
            <Field
              label="Note (optional)"
              value={member.note}
              placeholder="Wig fitting first"
              onChange={(v) => patch(member.id, { note: v })}
            />
          </div>
        </div>
      ))}
      {importing && (
        <ImportDialog
          title="Paste cast list"
          noun="cast member"
          placeholder={PLACEHOLDER}
          parse={parseCast}
          describe={describeCast}
          onImport={addParsed}
          onCancel={() => setImporting(false)}
        />
      )}
    </section>
  );
}
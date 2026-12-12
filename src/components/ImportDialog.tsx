import { useId, useMemo, useState } from "react";
import { formatTime } from "../time";
import type { ParseResult } from "../parser";
import { PickerSheet } from "./PickerSheet";

type Row = { time: string; title: string; detail: string };

type Props<T> = {
  title: string;
  noun: string;
  placeholder: string;
  parse: (text: string) => ParseResult<T>;
  describe: (item: T) => Row;
  onImport: (items: T[]) => void;
  onCancel: () => void;
};

export function ImportDialog<T>({
  title,
  noun,
  placeholder,
  parse,
  describe,
  onImport,
  onCancel,
}: Props<T>) {
  const id = useId();
  const [text, setText] = useState("");
  const result = useMemo(() => parse(text), [parse, text]);
  const count = result.items.length;
  const skipped = result.skipped.length;

  return (
    <PickerSheet
      title={title}
      wide
      onCancel={onCancel}
      onDone={() => onImport(result.items)}
      doneLabel={count === 0 ? "Add" : `Add ${count} ${noun}${count === 1 ? "" : "s"}`}
      doneDisabled={count === 0}
    >
      <div className="field">
        <label htmlFor={id}>Paste your list, one per line</label>
        <textarea
          id={id}
          rows={6}
          value={text}
          placeholder={placeholder}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <p className="import-hint">Times without AM or PM are read as 24-hour.</p>

      {count > 0 && (
        <ul className="preview" aria-label="Preview">
          {result.items.map((item, index) => {
            const row = describe(item);
            return (
              <li className="preview-row" key={index}>
                <span className="preview-time">
                  {row.time ? formatTime(row.time) : "TBC"}
                </span>
                <div>
                  <div className="preview-title">{row.title}</div>
                  {row.detail && <div className="preview-detail">{row.detail}</div>}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {skipped > 0 && (
        <div className="skipped">
          <strong>
            {skipped} {skipped === 1 ? "line" : "lines"} could not be read and will be
            skipped:
          </strong>
          <ul>
            {result.skipped.map((line, index) => (
              <li key={index}>{line}</li>
            ))}
          </ul>
        </div>
      )}
    </PickerSheet>
  );
}
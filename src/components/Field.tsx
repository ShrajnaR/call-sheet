import { useId } from "react";
import { DateInput } from "./DateInput";
import { TimeInput } from "./TimeInput";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "date" | "time";
  placeholder?: string;
  multiline?: boolean;
};

export function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  multiline = false,
}: Props) {
  const id = useId();

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea
          id={id}
          rows={3}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : type === "time" ? (
        <TimeInput id={id} value={value} onChange={onChange} />
      ) : type === "date" ? (
        <DateInput id={id} value={value} onChange={onChange} />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}
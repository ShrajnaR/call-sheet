import { useState } from "react";
import { buildDate, daysInMonth, formatDate, MONTHS, parseDate, todayParts } from "../date";
import { PickerSheet } from "./PickerSheet";
import { WheelPicker } from "./WheelPicker";

type Props = {
  id: string;
  value: string;
  onChange: (value: string) => void;
};

export function DateInput({ id, value, onChange }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        id={id}
        className={value ? "picker-btn" : "picker-btn empty"}
        onClick={() => setOpen(true)}
      >
        {value ? formatDate(value) : "Select date"}
      </button>
      {open && (
        <DateSheet
          initial={value}
          onCancel={() => setOpen(false)}
          onDone={(next) => {
            onChange(next);
            setOpen(false);
          }}
        />
      )}
    </>
  );
}

type SheetProps = {
  initial: string;
  onCancel: () => void;
  onDone: (value: string) => void;
};

function DateSheet({ initial, onCancel, onDone }: SheetProps) {
  const start = parseDate(initial) ?? todayParts();
  const [year, setYear] = useState(start.year);
  const [month, setMonth] = useState(start.month);
  const [day, setDay] = useState(start.day);
  const [years] = useState(() => {
    const thisYear = todayParts().year;
    const first = Math.min(thisYear - 1, start.year);
    const last = Math.max(thisYear + 3, start.year);
    return Array.from({ length: last - first + 1 }, (_, i) => first + i);
  });

  const dim = daysInMonth(year, month);
  const days = Array.from({ length: dim }, (_, i) => String(i + 1));

  const changeMonth = (i: number) => {
    setMonth(i + 1);
    setDay((d) => Math.min(d, daysInMonth(year, i + 1)));
  };

  const changeYear = (i: number) => {
    setYear(years[i]);
    setDay((d) => Math.min(d, daysInMonth(years[i], month)));
  };

  return (
    <PickerSheet
      title="Select date"
      onCancel={onCancel}
      onDone={() => onDone(buildDate(year, month, day))}
      onClear={initial ? () => onDone("") : undefined}
    >
      <div className="wheels">
        <WheelPicker
          label="Day"
          items={days}
          index={Math.min(day, dim) - 1}
          onChange={(i) => setDay(i + 1)}
        />
        <WheelPicker label="Month" items={MONTHS} index={month - 1} onChange={changeMonth} />
        <WheelPicker
          label="Year"
          items={years.map(String)}
          index={years.indexOf(year)}
          onChange={changeYear}
        />
      </div>
    </PickerSheet>
  );
}
import { useState } from "react";
import { buildTime, formatTime, parseTime } from "../time";
import { PickerSheet } from "./PickerSheet";
import { WheelPicker } from "./WheelPicker";

const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));
const PERIODS = ["AM", "PM"];

type Props = {
  id: string;
  value: string;
  onChange: (value: string) => void;
};

export function TimeInput({ id, value, onChange }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        id={id}
        className={value ? "picker-btn" : "picker-btn empty"}
        onClick={() => setOpen(true)}
      >
        {value ? formatTime(value) : "Select time"}
      </button>
      {open && (
        <TimeSheet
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

function TimeSheet({ initial, onCancel, onDone }: SheetProps) {
  const start = parseTime(initial) ?? { hour12: 7, minute: 0, pm: false };
  const [hour, setHour] = useState(start.hour12 - 1);
  const [minute, setMinute] = useState(start.minute);
  const [period, setPeriod] = useState(start.pm ? 1 : 0);

  return (
    <PickerSheet
      title="Select time"
      onCancel={onCancel}
      onDone={() => onDone(buildTime(hour + 1, minute, period === 1))}
      onClear={initial ? () => onDone("") : undefined}
    >
      <div className="wheels">
        <WheelPicker label="Hour" items={HOURS} index={hour} onChange={setHour} />
        <WheelPicker label="Minute" items={MINUTES} index={minute} onChange={setMinute} />
        <WheelPicker label="AM or PM" items={PERIODS} index={period} onChange={setPeriod} />
      </div>
    </PickerSheet>
  );
}
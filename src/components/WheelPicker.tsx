import { useEffect, useRef } from "react";
import type { KeyboardEvent } from "react";

const ITEM_HEIGHT = 44;

type Props = {
  label: string;
  items: string[];
  index: number;
  onChange: (index: number) => void;
};

export function WheelPicker({ label, items, index, onChange }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const el = ref.current;
    if (el && Math.abs(el.scrollTop - index * ITEM_HEIGHT) > 1) {
      el.scrollTop = index * ITEM_HEIGHT;
    }
  }, [index, items.length]);

  const settle = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const el = ref.current;
      if (!el) return;
      const next = Math.min(
        items.length - 1,
        Math.max(0, Math.round(el.scrollTop / ITEM_HEIGHT)),
      );
      if (next !== index) onChange(next);
    }, 120);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" && index < items.length - 1) {
      e.preventDefault();
      onChange(index + 1);
    } else if (e.key === "ArrowUp" && index > 0) {
      e.preventDefault();
      onChange(index - 1);
    }
  };

  return (
    <div
      className="wheel"
      ref={ref}
      role="listbox"
      aria-label={label}
      tabIndex={0}
      onScroll={settle}
      onKeyDown={onKeyDown}
    >
      {items.map((text, i) => (
        <div
          key={text}
          role="option"
          aria-selected={i === index}
          className={i === index ? "wheel-item selected" : "wheel-item"}
          onClick={() => onChange(i)}
        >
          {text}
        </div>
      ))}
    </div>
  );
}
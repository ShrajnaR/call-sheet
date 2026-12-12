import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
  onCancel: () => void;
  onDone: () => void;
  onClear?: () => void;
};

export function PickerSheet({ title, children, onCancel, onDone, onClear }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onCancel();
      }}
    >
      <div className="sheet-body">
        <h3 className="sheet-title">{title}</h3>
        {children}
        <div className="sheet-actions">
          {onClear && (
            <button type="button" className="btn-link danger" onClick={onClear}>
              Clear
            </button>
          )}
          <span className="spacer" />
          <button type="button" className="btn-link" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn" onClick={onDone}>
            Done
          </button>
        </div>
      </div>
    </dialog>
  );
}
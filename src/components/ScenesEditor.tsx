import type { CallSheet, Scene } from "../types";
import { newId } from "../id";
import { Field } from "./Field";

type Props = {
  sheet: CallSheet;
  onChange: (next: CallSheet) => void;
};

export function ScenesEditor({ sheet, onChange }: Props) {
  const setScenes = (scenes: Scene[]) => onChange({ ...sheet, scenes });

  const add = () =>
    setScenes([
      ...sheet.scenes,
      {
        id: newId(),
        number: String(sheet.scenes.length + 1),
        heading: "",
        description: "",
        time: "",
      },
    ]);

  const patch = (id: string, change: Partial<Scene>) =>
    setScenes(sheet.scenes.map((s) => (s.id === id ? { ...s, ...change } : s)));

  const remove = (id: string) => setScenes(sheet.scenes.filter((s) => s.id !== id));

  return (
    <section className="card">
      <div className="section-head">
        <h2>Scenes ({sheet.scenes.length})</h2>
        <button type="button" className="btn" onClick={add}>
          + Add scene
        </button>
      </div>
      {sheet.scenes.length === 0 && (
        <p className="empty">No scenes yet. Add the first one.</p>
      )}
      {sheet.scenes.map((scene, index) => (
        <div className="item" key={scene.id}>
          <div className="item-head">
            <span className="item-title">Scene {scene.number || index + 1}</span>
            <button
              type="button"
              className="btn-link danger"
              aria-label={`Remove scene ${scene.number || index + 1}`}
              onClick={() => remove(scene.id)}
            >
              Remove
            </button>
          </div>
          <div className="grid">
            <Field
              label="Scene number"
              value={scene.number}
              placeholder="12A"
              onChange={(v) => patch(scene.id, { number: v })}
            />
            <Field
              label="Scene time"
              type="time"
              value={scene.time}
              onChange={(v) => patch(scene.id, { time: v })}
            />
            <div className="span-2">
              <Field
                label="Heading (optional)"
                value={scene.heading}
                placeholder="INT. KITCHEN - DAY"
                onChange={(v) => patch(scene.id, { heading: v })}
              />
            </div>
            <div className="span-2">
              <Field
                label="Description"
                multiline
                value={scene.description}
                placeholder="Asha finds the letter"
                onChange={(v) => patch(scene.id, { description: v })}
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
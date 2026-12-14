import { useState } from "react";
import type { CallSheet, Scene } from "../types";
import { newId } from "../id";
import { nextSceneNumber } from "../sceneNumber";
import { parseScenes } from "../parser";
import type { ParsedScene } from "../parser";
import { Field } from "./Field";
import { ImportDialog } from "./ImportDialog";

const PLACEHOLDER = [
  "Scene 9 | 7:30 AM | EXT. BEACH ROAD - DAWN | Devika cycles to the harbour",
  "Scene 15 | 11:00 AM | EXT. FISHING NETS - DAY | Appachan teaches Sunny",
].join("\n");

const describeScene = (scene: ParsedScene) => ({
  time: scene.time,
  title: `Scene ${scene.number || "-"}${scene.heading ? ` · ${scene.heading}` : ""}`,
  detail: scene.description,
});

type Props = {
  sheet: CallSheet;
  onChange: (next: CallSheet) => void;
};

export function ScenesEditor({ sheet, onChange }: Props) {
  const [importing, setImporting] = useState(false);
  const setScenes = (scenes: Scene[]) => onChange({ ...sheet, scenes });

  const add = () =>
    setScenes([
      ...sheet.scenes,
      {
        id: newId(),
        number: nextSceneNumber(sheet.scenes.map((s) => s.number)),
        heading: "",
        description: "",
        time: "",
      },
    ]);

  const addParsed = (items: ParsedScene[]) => {
    setScenes([...sheet.scenes, ...items.map((item) => ({ ...item, id: newId() }))]);
    setImporting(false);
  };

  const patch = (id: string, change: Partial<Scene>) =>
    setScenes(sheet.scenes.map((s) => (s.id === id ? { ...s, ...change } : s)));

  const remove = (id: string) => setScenes(sheet.scenes.filter((s) => s.id !== id));

  return (
    <section className="card">
      <div className="section-head">
        <h2>Scenes ({sheet.scenes.length})</h2>
        <div className="head-actions">
          <button
            type="button"
            className="btn-secondary small"
            onClick={() => setImporting(true)}
          >
            Paste list
          </button>
          <button type="button" className="btn" onClick={add}>
            + Add scene
          </button>
        </div>
      </div>
      {sheet.scenes.length === 0 && (
        <p className="empty">No scenes yet. Add the first one or paste a list.</p>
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
      {importing && (
        <ImportDialog
          title="Paste scene list"
          noun="scene"
          placeholder={PLACEHOLDER}
          parse={parseScenes}
          describe={describeScene}
          onImport={addParsed}
          onCancel={() => setImporting(false)}
        />
      )}
    </section>
  );
}
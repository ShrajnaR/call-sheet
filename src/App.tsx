import { useSheet } from "./useSheet";

export default function App() {
  const { sheet, update, saveFailed } = useSheet();

  return (
    <main style={{ padding: 16 }}>
      <h1>Call Sheet</h1>
      <label>
        Production title{" "}
        <input
          value={sheet.title}
          onChange={(e) => update({ ...sheet, title: e.target.value })}
        />
      </label>
      {saveFailed && <p>Could not save in this browser.</p>}
    </main>
  );
}
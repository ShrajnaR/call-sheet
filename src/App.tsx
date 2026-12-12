import { useState } from "react";
import { useSheet } from "./useSheet";
import { isBlank, sheetIssues } from "./validate";
import { exampleSheet } from "./example";
import { emptySheet } from "./types";
import { ShootDayForm } from "./components/ShootDayForm";
import { ScenesEditor } from "./components/ScenesEditor";
import { CastEditor } from "./components/CastEditor";
import { SheetView } from "./components/SheetView";
import { StartCard } from "./components/StartCard";

type Tab = "edit" | "sheet";

export default function App() {
  const { sheet, update, saveFailed } = useSheet();
  const [tab, setTab] = useState<Tab>(() =>
    sheetIssues(sheet).length === 0 ? "sheet" : "edit",
  );
  const issues = sheetIssues(sheet);
  const blank = isBlank(sheet);

  const show = (next: Tab) => {
    setTab(next);
    window.scrollTo({ top: 0 });
  };

  const loadExample = () => {
    if (!blank && !window.confirm("Replace your current sheet with the example?")) return;
    update(exampleSheet());
    show("sheet");
  };

  const clearSheet = () => {
    if (window.confirm("Clear everything on this sheet? This cannot be undone.")) {
      update(emptySheet());
    }
  };

  return (
    <>
      <header className="app-header">
        <div className="app-header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            Call Sheet
          </div>
          <nav className="tabs" aria-label="View">
            <button
              type="button"
              className="tab"
              aria-pressed={tab === "edit"}
              onClick={() => show("edit")}
            >
              Edit
            </button>
            <button
              type="button"
              className="tab"
              aria-pressed={tab === "sheet"}
              onClick={() => show("sheet")}
            >
              Sheet
            </button>
          </nav>
        </div>
      </header>
      <main className="container">
        {saveFailed && (
          <div className="banner error" role="alert">
            This browser blocked saving. Your changes will be lost on refresh.
          </div>
        )}
        {tab === "edit" ? (
          <>
            {blank ? (
              <StartCard onLoadExample={loadExample} />
            ) : (
              <div className={issues.length === 0 ? "status ok" : "status warn"}>
                {issues.length === 0
                  ? "Sheet complete"
                  : `Still needed: ${issues.join(", ")}`}
              </div>
            )}
            <ShootDayForm sheet={sheet} onChange={update} />
            <ScenesEditor sheet={sheet} onChange={update} />
            <CastEditor sheet={sheet} onChange={update} />
            <div className="tools">
              <button type="button" className="btn-secondary" onClick={loadExample}>
                Load example
              </button>
              <button type="button" className="btn-link danger" onClick={clearSheet}>
                Clear sheet
              </button>
            </div>
          </>
        ) : blank ? (
          <StartCard onLoadExample={loadExample} onStart={() => show("edit")} />
        ) : (
          <SheetView sheet={sheet} />
        )}
      </main>
    </>
  );
}
import { useSheet } from "./useSheet";
import { sheetIssues } from "./validate";
import { ShootDayForm } from "./components/ShootDayForm";
import { ScenesEditor } from "./components/ScenesEditor";
import { CastEditor } from "./components/CastEditor";

export default function App() {
  const { sheet, update, saveFailed } = useSheet();
  const issues = sheetIssues(sheet);

  return (
    <>
      <header className="app-header">
        <div className="app-header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            Call Sheet
          </div>
        </div>
      </header>
      <main className="container">
        {saveFailed && (
          <div className="banner error" role="alert">
            This browser blocked saving. Your changes will be lost on refresh.
          </div>
        )}
        <div className={issues.length === 0 ? "status ok" : "status warn"}>
          {issues.length === 0 ? "Sheet complete" : `Still needed: ${issues.join(", ")}`}
        </div>
        <ShootDayForm sheet={sheet} onChange={update} />
        <ScenesEditor sheet={sheet} onChange={update} />
        <CastEditor sheet={sheet} onChange={update} />
      </main>
    </>
  );
}
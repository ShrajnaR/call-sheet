import { useEffect, useMemo, useState } from "react";
import { useSheet } from "./useSheet";
import { clearHash, useHash } from "./useHash";
import { isBlank, sheetIssues } from "./validate";
import { exampleSheet } from "./example";
import { emptySheet } from "./types";
import type { CallSheet } from "./types";
import { isShareHash, sheetFromHash, shareUrl } from "./share";
import { shareLink } from "./shareAction";
import { AppHeader } from "./components/AppHeader";
import type { Tab } from "./components/AppHeader";
import { ShootDayForm } from "./components/ShootDayForm";
import { ScenesEditor } from "./components/ScenesEditor";
import { CastEditor } from "./components/CastEditor";
import { SheetView } from "./components/SheetView";
import { StartCard } from "./components/StartCard";

type Undo = { sheet: CallSheet; message: string };

export default function App() {
  const { sheet, update, saveFailed } = useSheet();
  const hash = useHash();
  const shared = useMemo(() => sheetFromHash(hash), [hash]);
  const sharing = isShareHash(hash);
  const issues = sheetIssues(sheet);
  const blank = isBlank(sheet);
  const [tab, setTab] = useState<Tab>(() => (issues.length === 0 ? "sheet" : "edit"));
  const [notice, setNotice] = useState("");
  const [undo, setUndo] = useState<Undo | null>(null);
  const shownTitle = (sharing ? shared?.title : sheet.title) ?? "";

  useEffect(() => {
    document.title = shownTitle ? `${shownTitle} - Call Sheet` : "Call Sheet";
  }, [shownTitle]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!undo) return undefined;
    const timer = window.setTimeout(() => setUndo(null), 10000);
    return () => window.clearTimeout(timer);
  }, [undo]);

  const show = (next: Tab) => {
    setTab(next);
    window.scrollTo({ top: 0 });
  };

  const replaceSheet = (next: CallSheet, message: string, nextTab: Tab) => {
    setUndo(blank ? null : { sheet, message });
    update(next);
    show(nextTab);
  };

  const loadExample = () =>
    replaceSheet(exampleSheet(), "Your previous sheet was replaced.", "sheet");

  const newSheet = () => replaceSheet(emptySheet(), "Started a new sheet.", "edit");

  const restore = () => {
    if (!undo) return;
    update(undo.sheet);
    setUndo(null);
  };

  const saveCopy = () => {
    if (!shared) return;
    replaceSheet(shared, "Your previous sheet was replaced.", "edit");
    clearHash();
  };

  const share = async () => {
    const url = shareUrl(sheet, window.location.origin + window.location.pathname);
    const title = sheet.title || "Call sheet";
    const result = await shareLink(url, title, `Call sheet: ${title}`);
    if (result === "copied") setNotice("Link copied");
  };

  if (sharing) {
    return (
      <>
        <div className="no-print">
          <AppHeader />
        </div>
        <main className="container">
          {shared ? (
            <>
              <div className="shared-bar no-print">
                <p>You are viewing a shared call sheet.</p>
                <div className="actions">
                  <button type="button" className="btn-secondary" onClick={() => window.print()}>
                    Print / Save PDF
                  </button>
                  <button type="button" className="btn" onClick={saveCopy}>
                    Save a copy to edit
                  </button>
                </div>
              </div>
              <SheetView sheet={shared} />
            </>
          ) : (
            <section className="start">
              <h2>This link can't be opened</h2>
              <p>It may be cut off or damaged. Ask for the link again.</p>
              <div className="start-actions">
                <button type="button" className="btn" onClick={clearHash}>
                  Go to my sheet
                </button>
              </div>
            </section>
          )}
        </main>
      </>
    );
  }

  return (
    <>
      <div className="no-print">
        <AppHeader tab={tab} onTab={show} />
      </div>
      <main className="container">
        {saveFailed && (
          <div className="banner error no-print" role="alert">
            This browser blocked saving. Your changes will be lost on refresh.
          </div>
        )}
        {undo && (
          <div className="undo no-print" role="status">
            <span>{undo.message}</span>
            <button type="button" className="btn-link" onClick={restore}>
              Undo
            </button>
          </div>
        )}
        {tab === "edit" ? (
          <>
            {blank ? (
              <div className="top-actions">
                <button type="button" className="btn-secondary" onClick={loadExample}>
                  Load example
                </button>
              </div>
            ) : (
              <div className="edit-top">
                <div className={issues.length === 0 ? "status ok" : "status warn"}>
                  {issues.length === 0
                    ? "Sheet complete"
                    : `Still needed: ${issues.join(", ")}`}
                </div>
                <button type="button" className="btn-secondary small" onClick={newSheet}>
                  New sheet
                </button>
              </div>
            )}
            <ShootDayForm sheet={sheet} onChange={update} />
            <ScenesEditor sheet={sheet} onChange={update} />
            <CastEditor sheet={sheet} onChange={update} />
          </>
        ) : blank ? (
          <StartCard onLoadExample={loadExample} onStart={() => show("edit")} />
        ) : (
          <>
            <div className="actions no-print">
              <button type="button" className="btn" onClick={share}>
                Share
              </button>
              <button type="button" className="btn-secondary" onClick={() => window.print()}>
                Print / Save PDF
              </button>
            </div>
            {notice ? (
              <p className="notice no-print" role="status">
                {notice}
              </p>
            ) : (
              <p className="hint no-print">
                The link holds a snapshot of this sheet. Share again after you change anything.
              </p>
            )}
            <button
              type="button"
              className="btn-secondary small new-sheet no-print"
              onClick={newSheet}
            >
              New sheet
            </button>
            <SheetView sheet={sheet} />
          </>
        )}
      </main>
    </>
  );
}
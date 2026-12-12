export type Tab = "edit" | "sheet";

type Props = {
  tab?: Tab;
  onTab?: (tab: Tab) => void;
};

export function AppHeader({ tab, onTab }: Props) {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          Call Sheet
        </div>
        {tab && onTab && (
          <nav className="tabs" aria-label="View">
            <button
              type="button"
              className="tab"
              aria-pressed={tab === "edit"}
              onClick={() => onTab("edit")}
            >
              Edit
            </button>
            <button
              type="button"
              className="tab"
              aria-pressed={tab === "sheet"}
              onClick={() => onTab("sheet")}
            >
              Sheet
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
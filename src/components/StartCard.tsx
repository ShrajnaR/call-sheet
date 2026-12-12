type Props = {
  onLoadExample: () => void;
  onStart?: () => void;
};

export function StartCard({ onLoadExample, onStart }: Props) {
  return (
    <section className="start">
      <h2>Build today's call sheet</h2>
      <p>
        Add the shoot day, scenes and cast. The sheet sorts everything by time and
        opens cleanly on any phone.
      </p>
      <div className="start-actions">
        <button type="button" className="btn" onClick={onLoadExample}>
          Load example
        </button>
        {onStart && (
          <button type="button" className="btn-ghost" onClick={onStart}>
            Start from scratch
          </button>
        )}
      </div>
    </section>
  );
}
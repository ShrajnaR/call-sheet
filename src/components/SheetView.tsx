import type { CallSheet } from "../types";
import { formatDate } from "../date";
import { formatTime, isValidTime, sortByTime } from "../time";
import { mapsUrl } from "../maps";

function TimeCell({ time }: { time: string }) {
  if (!isValidTime(time)) return <span className="row-time tbc">TBC</span>;
  return (
    <time className="row-time" dateTime={time}>
      {formatTime(time)}
    </time>
  );
}

export function SheetView({ sheet }: { sheet: CallSheet }) {
  const scenes = sortByTime(sheet.scenes, (s) => s.time);
  const cast = sortByTime(sheet.cast, (c) => c.callTime);
  const maps = mapsUrl(sheet.location, sheet.address);

  return (
    <article className="doc">
      <header className="doc-hero">
        <p className="doc-kicker">
          Call sheet{sheet.dayLabel ? ` · ${sheet.dayLabel}` : ""}
        </p>
        <h1 className="doc-title">{sheet.title || "Untitled production"}</h1>
        <p className="doc-date">
          {sheet.date ? formatDate(sheet.date) : "Date to be confirmed"}
        </p>
        <div className="doc-call">
          <span className="doc-call-label">General call</span>
          {isValidTime(sheet.generalCall) ? (
            <time className="doc-call-time" dateTime={sheet.generalCall}>
              {formatTime(sheet.generalCall)}
            </time>
          ) : (
            <span className="doc-call-time">TBC</span>
          )}
        </div>
      </header>

      <section className="card">
        <p className="info-label">Location</p>
        <p className="info-main">{sheet.location || "To be confirmed"}</p>
        {sheet.address && <p className="info-sub">{sheet.address}</p>}
        {maps && (
          <a className="btn maps-btn" href={maps} target="_blank" rel="noreferrer">
            Open in Maps
          </a>
        )}
        {sheet.hospital && (
          <div className="info-extra">
            <p className="info-label">Nearest hospital</p>
            <p className="info-main">{sheet.hospital}</p>
          </div>
        )}
      </section>

      <section className="card">
        <h2>Schedule ({scenes.length})</h2>
        {scenes.length === 0 ? (
          <p className="empty">No scenes added.</p>
        ) : (
          <ol className="rows">
            {scenes.map((scene) => (
              <li className="row" key={scene.id}>
                <TimeCell time={scene.time} />
                <div>
                  <div className="row-title">
                    <span className="badge">Scene {scene.number || "-"}</span>
                    {scene.heading && <span>{scene.heading}</span>}
                  </div>
                  {scene.description && <p className="row-text">{scene.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="card">
        <h2>Cast ({cast.length})</h2>
        {cast.length === 0 ? (
          <p className="empty">No cast added.</p>
        ) : (
          <ol className="rows">
            {cast.map((member) => (
              <li className="row" key={member.id}>
                <TimeCell time={member.callTime} />
                <div>
                  <div className="row-title">{member.name || "Unnamed"}</div>
                  {member.character && <p className="row-text">as {member.character}</p>}
                  {member.note && <p className="row-note">{member.note}</p>}
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {sheet.notes && (
        <section className="card">
          <p className="info-label">Notes</p>
          <p className="info-notes">{sheet.notes}</p>
        </section>
      )}
    </article>
  );
}
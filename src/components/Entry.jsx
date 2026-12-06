// One expandable row (native <details>, so no JS state or animation library needed).
export default function Entry({ metric, badge, title, summary, children }) {
  return (
    <details className="entry">
      <summary>
        {metric && <span className="metric">{metric}</span>}
        <span className="entry-text">
          <strong>{title}</strong>
          <small>{summary}</small>
        </span>
        {badge && <span className="badge">{badge}</span>}
      </summary>
      <div className="entry-body">{children}</div>
    </details>
  );
}


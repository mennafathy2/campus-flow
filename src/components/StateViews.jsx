export function Loader({ label = 'Loading…' }) {
  return (
    <div className="state-view">
      <span className="spinner" />
      <p>{label}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-view state-error">
      <span className="state-icon">!</span>
      <p>{message}</p>
      <button type="button" className="btn" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="state-view">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

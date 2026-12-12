import { Link } from 'react-router-dom';

export default function StatCard({ label, value, to, tone = 'default', hint }) {
  const body = (
    <>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      {hint && <small className="stat-hint">{hint}</small>}
    </>
  );
  return to ? (
    <Link to={to} className={`stat-card tone-${tone}`}>
      {body}
    </Link>
  ) : (
    <div className={`stat-card tone-${tone}`}>{body}</div>
  );
}

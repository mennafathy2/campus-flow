import { Link } from 'react-router-dom';

export default function StatCard({ label, value, to }) {
  return (
    <Link to={to} className="stat-card">
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
    </Link>
  );
}

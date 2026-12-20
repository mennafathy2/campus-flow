import { Link } from 'react-router-dom';
import { StatusBadge } from '../components/Badges';
import StatCard from '../components/StatCard';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';
import { STATUSES } from '../utils/constants';
import { formatDate, todayISO } from '../utils/dates';

export default function DashboardPage() {
  const { courses, tasks, loading, error, loadData, getCourse } = useData();

  if (loading) return <Loader label="Loading dashboard…" />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  // Tasks that are not completed and not past their due date, soonest first.
  const upcoming = tasks
    .filter((t) => t.status !== 'Completed' && t.dueDate >= todayISO())
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  // The 5 tasks changed most recently.
  const recent = [...tasks].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">An overview of your courses and tasks.</p>
        </div>
        <div className="header-actions">
          <Link to="/courses" className="btn">
            View courses
          </Link>
          <Link to="/tasks" className="btn btn-primary">
            View tasks
          </Link>
        </div>
      </header>

      <section className="stats-grid">
        <StatCard label="Courses" value={courses.length} to="/courses" />
        <StatCard label="Tasks" value={tasks.length} to="/tasks" />
      </section>

      <section className="card">
        <h2>Tasks by status</h2>
        <div className="status-stats">
          {STATUSES.map((status) => (
            <span key={status} className="status-stat">
              <StatusBadge status={status} />
              <strong>{tasks.filter((t) => t.status === status).length}</strong>
            </span>
          ))}
        </div>
      </section>

      <div className="two-col">
        <section className="card">
          <h2>Upcoming deadlines</h2>
          {upcoming.length === 0 ? (
            <EmptyState title="Nothing due soon" />
          ) : (
            <ul className="mini-list">
              {upcoming.map((t) => (
                <li key={t.id}>
                  <Link to={`/tasks/${t.id}`}>{t.title}</Link>
                  <span className="chip">{getCourse(t.courseId)?.code}</span>
                  <span className="due">{formatDate(t.dueDate)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <h2>Recently updated</h2>
          {recent.length === 0 ? (
            <EmptyState title="No tasks yet" />
          ) : (
            <ul className="mini-list">
              {recent.map((t) => (
                <li key={t.id}>
                  <Link to={`/tasks/${t.id}`}>{t.title}</Link>
                  <StatusBadge status={t.status} />
                  <span className="muted small">{new Date(t.updatedAt).toLocaleDateString()}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

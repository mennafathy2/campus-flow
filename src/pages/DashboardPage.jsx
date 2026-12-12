import { Link } from 'react-router-dom';
import { CourseChip, StatusBadge } from '../components/Badges';
import StatCard from '../components/StatCard';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';
import { STATUSES, STATUS_CLASS } from '../utils/constants';
import { daysUntil, dueLabel, isOverdue, timeAgo } from '../utils/dates';

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function DashboardPage() {
  const { courses, tasks, loading, error, reload, getCourse } = useData();

  if (loading) return <Loader label="Loading your dashboard…" />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const counts = Object.fromEntries(STATUSES.map((s) => [s, tasks.filter((t) => t.status === s).length]));
  const completion = tasks.length ? Math.round((counts.Completed / tasks.length) * 100) : 0;
  const overdue = tasks.filter(isOverdue).length;

  const upcoming = tasks
    .filter((t) => t.status !== 'Completed' && daysUntil(t.dueDate) >= 0)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const recent = [...tasks].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>{greeting()} 👋</h1>
          <p className="muted">Here is where your semester stands today.</p>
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

      <section className="stats-grid" aria-label="Totals">
        <StatCard label="Courses" value={courses.length} to="/courses" tone="accent" />
        <StatCard label="Tasks" value={tasks.length} to="/tasks" tone="accent" />
        <StatCard label="Overdue" value={overdue} tone={overdue ? 'danger' : 'default'} hint={overdue ? 'Needs attention' : 'All on track'} />
        <StatCard label="Completion" value={`${completion}%`} tone="success" hint={`${counts.Completed} of ${tasks.length} done`} />
      </section>

      <section className="card">
        <h2>Tasks by status</h2>
        <div className="progress-bar" aria-hidden="true">
          {STATUSES.map((s) => (
            <span
              key={s}
              className={`segment status-${STATUS_CLASS[s]}`}
              style={{ width: `${tasks.length ? (counts[s] / tasks.length) * 100 : 0}%` }}
            />
          ))}
        </div>
        <div className="status-stats">
          {STATUSES.map((s) => (
            <Link key={s} to={`/tasks?status=${encodeURIComponent(s)}`} className="status-stat">
              <StatusBadge status={s} />
              <strong>{counts[s]}</strong>
            </Link>
          ))}
        </div>
      </section>

      <div className="two-col">
        <section className="card">
          <div className="card-header">
            <h2>Upcoming deadlines</h2>
            <Link to="/tasks?sort=dueDate-asc" className="link">
              See all
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <EmptyState icon="🎉" title="Nothing due soon" />
          ) : (
            <ul className="mini-list">
              {upcoming.map((t) => (
                <li key={t.id}>
                  <Link to={`/tasks/${t.id}`}>{t.title}</Link>
                  <CourseChip course={getCourse(t.courseId)} />
                  <span className={`due ${daysUntil(t.dueDate) <= 2 ? 'soon' : ''}`}>{dueLabel(t.dueDate)}</span>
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
                  <span className="muted small">{timeAgo(t.updatedAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

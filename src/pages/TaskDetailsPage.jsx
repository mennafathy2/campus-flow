import { Link, useNavigate, useParams } from 'react-router-dom';
import { PriorityBadge, StatusBadge } from '../components/Badges';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';
import useTaskEditor from '../hooks/useTaskEditor';
import { STATUSES, STATUS_CLASS } from '../utils/constants';
import { dueLabel, formatDate, isOverdue, timeAgo } from '../utils/dates';

export default function TaskDetailsPage() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { loading, error, reload, getTask, getCourse, setTaskStatus } = useData();
  const task = getTask(taskId);
  const taskEditor = useTaskEditor({ onDeleted: () => navigate('/tasks') });

  if (loading) return <Loader label="Loading task…" />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!task) {
    return (
      <EmptyState icon="🔍" title="Task not found">
        <Link to="/tasks" className="btn">
          Back to tasks
        </Link>
      </EmptyState>
    );
  }

  const course = getCourse(task.courseId);

  return (
    <div className="page">
      <Link to="/tasks" className="back-link">
        ← All tasks
      </Link>
      <header className="detail-header">
        <div>
          <div className="task-meta">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
          </div>
          <h1>{task.title}</h1>
        </div>
        <div className="header-actions">
          <button type="button" className="btn" onClick={() => taskEditor.openEdit(task)}>
            Edit
          </button>
          <button type="button" className="btn btn-danger-outline" onClick={() => taskEditor.askDelete(task)}>
            Delete
          </button>
        </div>
      </header>

      <section className="card">
        <h2>Status</h2>
        <div className="segmented status-picker" role="group" aria-label="Update status">
          {STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              className={`status-${STATUS_CLASS[s]}`}
              aria-pressed={task.status === s}
              onClick={() => task.status !== s && setTaskStatus(task.id, s).catch(() => {})}
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Details</h2>
        <dl className="details">
          <dt>Description</dt>
          <dd>{task.description || <span className="muted">No description.</span>}</dd>
          <dt>Course</dt>
          <dd>
            {course ? (
              <Link to={`/courses/${course.id}`} className="link">
                {course.code} — {course.name}
              </Link>
            ) : (
              <span className="muted">No course</span>
            )}
          </dd>
          <dt>Due date</dt>
          <dd>
            {formatDate(task.dueDate)}{' '}
            {task.status !== 'Completed' && (
              <span className={`due ${isOverdue(task) ? 'overdue' : ''}`}>({dueLabel(task.dueDate)})</span>
            )}
          </dd>
          <dt>Priority</dt>
          <dd>{task.priority}</dd>
          <dt>Created</dt>
          <dd>{timeAgo(task.createdAt)}</dd>
          <dt>Last updated</dt>
          <dd>{timeAgo(task.updatedAt)}</dd>
        </dl>
      </section>

      {taskEditor.dialogs}
    </div>
  );
}

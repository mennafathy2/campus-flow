import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PriorityBadge, StatusBadge } from '../components/Badges';
import ConfirmModal from '../components/ConfirmModal';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';
import { STATUSES, STATUS_CLASS } from '../utils/constants';
import { formatDate, isOverdue } from '../utils/dates';

export default function TaskDetailsPage() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { courses, loading, error, loadData, getTask, getCourse, editTask, changeTaskStatus, removeTask } = useData();
  const [showForm, setShowForm] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  if (loading) return <Loader label="Loading task…" />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  const task = getTask(taskId);
  if (!task) {
    return (
      <EmptyState title="Task not found">
        <Link to="/tasks" className="btn">
          Back to tasks
        </Link>
      </EmptyState>
    );
  }

  const course = getCourse(task.courseId);

  const handleSave = async (values) => {
    await editTask(task.id, values);
    setShowForm(false);
  };

  const handleDelete = async () => {
    await removeTask(task.id);
    navigate('/tasks');
  };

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
          <button type="button" className="btn" onClick={() => setShowForm(true)}>
            Edit
          </button>
          <button type="button" className="btn btn-danger-outline" onClick={() => setShowDelete(true)}>
            Delete
          </button>
        </div>
      </header>

      <section className="card">
        <h2>Status</h2>
        <select
          className={`status-select status-${STATUS_CLASS[task.status]}`}
          value={task.status}
          onChange={(e) => changeTaskStatus(task.id, e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </section>

      <section className="card">
        <h2>Details</h2>
        <dl className="details">
          <dt>Description</dt>
          <dd>{task.description || 'No description.'}</dd>
          <dt>Course</dt>
          <dd>
            {course ? (
              <Link to={`/courses/${course.id}`} className="link">
                {course.code} - {course.name}
              </Link>
            ) : (
              'No course'
            )}
          </dd>
          <dt>Due date</dt>
          <dd>
            {formatDate(task.dueDate)}
            {isOverdue(task) && <span className="due overdue"> (overdue)</span>}
          </dd>
          <dt>Priority</dt>
          <dd>{task.priority}</dd>
        </dl>
      </section>

      <Modal open={showForm} title="Edit task" onClose={() => setShowForm(false)}>
        <TaskForm initial={task} courses={courses} onSubmit={handleSave} onCancel={() => setShowForm(false)} />
      </Modal>

      <ConfirmModal
        open={showDelete}
        title="Delete task?"
        message={`"${task.title}" will be deleted.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  );
}

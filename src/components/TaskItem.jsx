import { Link } from 'react-router-dom';
import { STATUSES, STATUS_CLASS } from '../utils/constants';
import { dueLabel, formatDate, isOverdue } from '../utils/dates';
import { CourseChip, PriorityBadge } from './Badges';

export default function TaskItem({ task, course, onStatusChange, onEdit, onDelete, showCourse = true, ...rest }) {
  const overdue = isOverdue(task);
  return (
    <li className={`task-item ${task.status === 'Completed' ? 'is-done' : ''}`} {...rest}>
      <div className="task-main">
        <Link to={`/tasks/${task.id}`} className="task-title">
          {task.title}
        </Link>
        <div className="task-meta">
          {showCourse && <CourseChip course={course} />}
          <PriorityBadge priority={task.priority} />
          <span className={`due ${overdue ? 'overdue' : ''}`} title={formatDate(task.dueDate)}>
            {task.status === 'Completed' ? formatDate(task.dueDate) : dueLabel(task.dueDate)}
          </span>
        </div>
      </div>
      <div className="task-actions">
        <select
          className={`status-select status-${STATUS_CLASS[task.status]}`}
          value={task.status}
          aria-label={`Status of ${task.title}`}
          onChange={(e) => onStatusChange(task.id, e.target.value).catch(() => {})}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button type="button" className="icon-btn" aria-label={`Edit ${task.title}`} onClick={() => onEdit(task)}>
          ✎
        </button>
        <button type="button" className="icon-btn danger" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task)}>
          🗑
        </button>
      </div>
    </li>
  );
}

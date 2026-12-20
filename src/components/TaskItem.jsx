import { Link } from 'react-router-dom';
import { STATUSES, STATUS_CLASS } from '../utils/constants';
import { formatDate, isOverdue } from '../utils/dates';
import { PriorityBadge } from './Badges';

export default function TaskItem({ task, course, onStatusChange, onEdit, onDelete }) {
  return (
    <li className={`task-item ${task.status === 'Completed' ? 'is-done' : ''}`}>
      <div className="task-main">
        <Link to={`/tasks/${task.id}`} className="task-title">
          {task.title}
        </Link>
        <div className="task-meta">
          {course && <span className="chip">{course.code}</span>}
          <PriorityBadge priority={task.priority} />
          <span className={`due ${isOverdue(task) ? 'overdue' : ''}`}>
            Due {formatDate(task.dueDate)}
            {isOverdue(task) && ' (overdue)'}
          </span>
        </div>
      </div>
      <div className="task-actions">
        <select
          className={`status-select status-${STATUS_CLASS[task.status]}`}
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button type="button" className="icon-btn" title="Edit" onClick={() => onEdit(task)}>
          ✎
        </button>
        <button type="button" className="icon-btn danger" title="Delete" onClick={() => onDelete(task)}>
          🗑
        </button>
      </div>
    </li>
  );
}

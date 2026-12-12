import { STATUS_CLASS } from '../utils/constants';

export function StatusBadge({ status }) {
  return <span className={`badge status-${STATUS_CLASS[status]}`}>{status}</span>;
}

export function PriorityBadge({ priority }) {
  return <span className={`badge priority-${priority.toLowerCase()}`}>{priority}</span>;
}

export function CourseChip({ course }) {
  if (!course) return <span className="chip muted">No course</span>;
  return (
    <span className="chip">
      <span className="dot" style={{ background: course.color }} />
      {course.code}
    </span>
  );
}

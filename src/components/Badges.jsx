import { STATUS_CLASS } from '../utils/constants';

export function StatusBadge({ status }) {
  return <span className={`badge status-${STATUS_CLASS[status]}`}>{status}</span>;
}

export function PriorityBadge({ priority }) {
  return <span className={`badge priority-${priority.toLowerCase()}`}>{priority}</span>;
}

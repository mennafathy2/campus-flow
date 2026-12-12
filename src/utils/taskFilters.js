import { PRIORITY_RANK } from './constants';

export const DEFAULT_FILTERS = {
  q: '',
  status: 'all',
  priority: 'all',
  course: 'all',
};

// Every active filter must match (filters combine with AND).
export function filterTasks(tasks, { q, status, priority, course }) {
  const query = q.trim().toLowerCase();
  return tasks.filter(
    (task) =>
      (!query || task.title.toLowerCase().includes(query)) &&
      (status === 'all' || task.status === status) &&
      (priority === 'all' || task.priority === priority) &&
      (course === 'all' || String(task.courseId) === course),
  );
}

export function sortTasks(tasks, sort) {
  const [field, direction] = sort.split('-');
  const sign = direction === 'desc' ? -1 : 1;
  return [...tasks].sort((a, b) => {
    const diff =
      field === 'priority'
        ? PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
        : a.dueDate.localeCompare(b.dueDate);
    // Ties fall back to the soonest due date so the order is stable.
    return sign * diff || a.dueDate.localeCompare(b.dueDate);
  });
}

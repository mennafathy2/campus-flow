export const STATUSES = ['To Do', 'In Progress', 'Completed'];

export const PRIORITIES = ['Low', 'Medium', 'High'];

export const PRIORITY_RANK = { Low: 1, Medium: 2, High: 3 };

export const STATUS_CLASS = {
  'To Do': 'todo',
  'In Progress': 'progress',
  Completed: 'done',
};

export const SORT_OPTIONS = [
  { value: 'dueDate-asc', label: 'Due date (soonest first)' },
  { value: 'dueDate-desc', label: 'Due date (latest first)' },
  { value: 'priority-desc', label: 'Priority (high to low)' },
  { value: 'priority-asc', label: 'Priority (low to high)' },
];

export const COURSE_COLORS = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6', '#14b8a6'];

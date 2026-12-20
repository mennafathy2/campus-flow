// Today as "YYYY-MM-DD", the same format the due dates use.
export function todayISO() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

export function formatDate(value) {
  if (!value) return '—';
  const [year, month, day] = value.split('-');
  return new Date(year, month - 1, day).toLocaleDateString();
}

export function isOverdue(task) {
  return task.status !== 'Completed' && task.dueDate < todayISO();
}

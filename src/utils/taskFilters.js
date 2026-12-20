const PRIORITY_ORDER = { High: 1, Medium: 2, Low: 3 };

// A task is shown only if it matches every filter.
export function filterTasks(tasks, filters) {
  const search = filters.search.trim().toLowerCase();
  return tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(search) &&
      (filters.status === 'all' || task.status === filters.status) &&
      (filters.priority === 'all' || task.priority === filters.priority) &&
      (filters.course === 'all' || String(task.courseId) === filters.course),
  );
}

export function sortTasks(tasks, sortBy) {
  const sorted = [...tasks];
  if (sortBy === 'priority') {
    sorted.sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);
  } else {
    sorted.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }
  return sorted;
}

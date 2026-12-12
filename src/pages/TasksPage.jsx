import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { StatusBadge } from '../components/Badges';
import TaskFilters from '../components/TaskFilters';
import TaskItem from '../components/TaskItem';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';
import { useProfile } from '../context/ProfileContext';
import useTaskEditor from '../hooks/useTaskEditor';
import { STATUSES } from '../utils/constants';
import { DEFAULT_FILTERS, filterTasks, sortTasks } from '../utils/taskFilters';

export default function TasksPage() {
  const { tasks, courses, loading, error, reload, getCourse, setTaskStatus } = useData();
  const { profile } = useProfile();
  const taskEditor = useTaskEditor();
  const [view, setView] = useState('list');
  const [dragOver, setDragOver] = useState(null);

  // Filters live in the URL so a filtered view can be bookmarked or linked to.
  const [params, setParams] = useSearchParams();
  const filters = Object.fromEntries(
    Object.entries(DEFAULT_FILTERS).map(([key, fallback]) => [key, params.get(key) ?? fallback]),
  );
  const sort = params.get('sort') ?? profile?.preferences?.defaultSort ?? 'dueDate-asc';
  const hasActive = Object.entries(DEFAULT_FILTERS).some(([key, fallback]) => filters[key] !== fallback);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value === '' || value === DEFAULT_FILTERS[key]) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const clearFilters = () => {
    const next = new URLSearchParams();
    if (params.has('sort')) next.set('sort', params.get('sort'));
    setParams(next, { replace: true });
  };

  if (loading) return <Loader label="Loading tasks…" />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const visible = sortTasks(filterTasks(tasks, filters), sort);

  const renderItem = (task, extra) => (
    <TaskItem
      key={task.id}
      task={task}
      course={getCourse(task.courseId)}
      onStatusChange={setTaskStatus}
      onEdit={taskEditor.openEdit}
      onDelete={taskEditor.askDelete}
      {...extra}
    />
  );

  const drop = (status) => (e) => {
    e.preventDefault();
    setDragOver(null);
    const task = tasks.find((t) => String(t.id) === e.dataTransfer.getData('text/plain'));
    if (task && task.status !== status) setTaskStatus(task.id, status).catch(() => {});
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Tasks</h1>
          <p className="muted">
            Showing {visible.length} of {tasks.length} tasks
          </p>
        </div>
        <div className="header-actions">
          <div className="segmented" role="group" aria-label="View">
            <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>
              List
            </button>
            <button type="button" aria-pressed={view === 'board'} onClick={() => setView('board')}>
              Board
            </button>
          </div>
          <button type="button" className="btn btn-primary" onClick={taskEditor.openCreate}>
            + Add task
          </button>
        </div>
      </header>

      <TaskFilters
        filters={filters}
        sort={sort}
        courses={courses}
        onFilterChange={setParam}
        onSortChange={(value) => setParam('sort', value)}
        onClear={clearFilters}
        hasActive={hasActive}
      />

      {visible.length === 0 ? (
        <EmptyState icon="🔍" title={tasks.length ? 'No tasks match these filters' : 'No tasks yet'}>
          {hasActive ? (
            <button type="button" className="btn" onClick={clearFilters}>
              Clear filters
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={taskEditor.openCreate}>
              Add your first task
            </button>
          )}
        </EmptyState>
      ) : view === 'list' ? (
        <ul className="task-list card">{visible.map((task) => renderItem(task))}</ul>
      ) : (
        <div className="board">
          {STATUSES.map((status) => {
            const column = visible.filter((t) => t.status === status);
            return (
              <section
                key={status}
                className={`board-column ${dragOver === status ? 'drag-over' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(status);
                }}
                onDragLeave={() => setDragOver(null)}
                onDrop={drop(status)}
              >
                <header>
                  <StatusBadge status={status} />
                  <span className="muted">{column.length}</span>
                </header>
                <ul className="task-list">
                  {column.map((task) =>
                    renderItem(task, {
                      draggable: true,
                      onDragStart: (e) => e.dataTransfer.setData('text/plain', String(task.id)),
                    }),
                  )}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      {taskEditor.dialogs}
    </div>
  );
}

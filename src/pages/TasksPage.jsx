import { useState } from 'react';
import { StatusBadge } from '../components/Badges';
import TaskItem from '../components/TaskItem';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';
import useTaskEditor from '../hooks/useTaskEditor';
import { STATUSES } from '../utils/constants';

export default function TasksPage() {
  const { tasks, loading, error, reload, getCourse, setTaskStatus } = useData();
  const taskEditor = useTaskEditor();
  const [view, setView] = useState('list');
  const [dragOver, setDragOver] = useState(null);

  if (loading) return <Loader label="Loading tasks…" />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const visible = [...tasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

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
          <p className="muted">{tasks.length} tasks</p>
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

      {visible.length === 0 ? (
        <EmptyState icon="📝" title="No tasks yet">
          <button type="button" className="btn btn-primary" onClick={taskEditor.openCreate}>
            Add your first task
          </button>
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

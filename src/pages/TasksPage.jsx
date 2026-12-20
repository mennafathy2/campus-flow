import { useState } from 'react';
import ConfirmModal from '../components/ConfirmModal';
import Modal from '../components/Modal';
import TaskFilters from '../components/TaskFilters';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';
import { filterTasks, sortTasks } from '../utils/taskFilters';

export default function TasksPage() {
  const { tasks, courses, loading, error, loadData, getCourse, addTask, editTask, changeTaskStatus, removeTask } =
    useData();

  const [filters, setFilters] = useState({ search: '', status: 'all', priority: 'all', course: 'all' });
  const [sortBy, setSortBy] = useState('dueDate');
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  if (loading) return <Loader label="Loading tasks…" />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  const visibleTasks = sortTasks(filterTasks(tasks, filters), sortBy);

  const openAdd = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleSave = async (values) => {
    if (editingTask) {
      await editTask(editingTask.id, values);
    } else {
      await addTask(values);
    }
    setShowForm(false);
  };

  const handleDelete = async () => {
    await removeTask(deletingTask.id);
    setDeletingTask(null);
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Tasks</h1>
          <p className="muted">
            Showing {visibleTasks.length} of {tasks.length} tasks
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          + Add task
        </button>
      </header>

      <TaskFilters
        filters={filters}
        setFilters={setFilters}
        sortBy={sortBy}
        setSortBy={setSortBy}
        courses={courses}
      />

      {visibleTasks.length === 0 ? (
        <EmptyState title="No tasks found" />
      ) : (
        <ul className="task-list card">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              course={getCourse(task.courseId)}
              onStatusChange={changeTaskStatus}
              onEdit={openEdit}
              onDelete={setDeletingTask}
            />
          ))}
        </ul>
      )}

      <Modal open={showForm} title={editingTask ? 'Edit task' : 'New task'} onClose={() => setShowForm(false)}>
        <TaskForm initial={editingTask} courses={courses} onSubmit={handleSave} onCancel={() => setShowForm(false)} />
      </Modal>

      <ConfirmModal
        open={deletingTask !== null}
        title="Delete task?"
        message={`"${deletingTask?.title}" will be deleted.`}
        onConfirm={handleDelete}
        onCancel={() => setDeletingTask(null)}
      />
    </div>
  );
}

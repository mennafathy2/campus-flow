import { useCallback, useState } from 'react';
import ConfirmModal from '../components/ConfirmModal';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import { useData } from '../context/DataContext';

// Add / edit / delete dialogs for tasks, shared by every page that lists tasks.
export default function useTaskEditor({ defaultCourseId, onDeleted } = {}) {
  const { courses, addTask, editTask, removeTask } = useData();
  const [editing, setEditing] = useState(null); // null = closed, {} = new task, task = edit
  const [deleting, setDeleting] = useState(null);

  const close = useCallback(() => setEditing(null), []);
  const cancelDelete = useCallback(() => setDeleting(null), []);

  const submit = async (values) => {
    if (editing.id) await editTask(editing.id, values);
    else await addTask(values);
    setEditing(null);
  };

  const confirmDelete = async () => {
    await removeTask(deleting.id);
    setDeleting(null);
    onDeleted?.();
  };

  const dialogs = (
    <>
      <Modal open={editing !== null} title={editing?.id ? 'Edit task' : 'New task'} onClose={close}>
        {editing && (
          <TaskForm
            initial={editing.id ? editing : undefined}
            courses={courses}
            defaultCourseId={defaultCourseId}
            onSubmit={submit}
            onCancel={close}
          />
        )}
      </Modal>
      <ConfirmModal
        open={deleting !== null}
        title="Delete task?"
        message={deleting && `"${deleting.title}" will be permanently deleted.`}
        confirmLabel="Delete task"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </>
  );

  return {
    openCreate: () => setEditing({}),
    openEdit: (task) => setEditing(task),
    askDelete: (task) => setDeleting(task),
    dialogs,
  };
}

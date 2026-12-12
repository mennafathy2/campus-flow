import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ConfirmModal from '../components/ConfirmModal';
import CourseForm from '../components/CourseForm';
import Modal from '../components/Modal';
import TaskItem from '../components/TaskItem';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';
import useTaskEditor from '../hooks/useTaskEditor';
import { STATUSES } from '../utils/constants';

export default function CourseDetailsPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { tasks, loading, error, reload, getCourse, editCourse, removeCourse, setTaskStatus } = useData();
  const course = getCourse(courseId);
  const taskEditor = useTaskEditor({ defaultCourseId: course?.id });
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const close = useCallback(() => setEditing(false), []);
  const cancelDelete = useCallback(() => setDeleting(false), []);

  if (loading) return <Loader label="Loading course…" />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!course) {
    return (
      <EmptyState icon="🔍" title="Course not found">
        <Link to="/courses" className="btn">
          Back to courses
        </Link>
      </EmptyState>
    );
  }

  const courseTasks = tasks
    .filter((t) => t.courseId === course.id)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const submit = async (values) => {
    await editCourse(course.id, values);
    setEditing(false);
  };

  const confirmDelete = async () => {
    await removeCourse(course.id);
    navigate('/courses');
  };

  return (
    <div className="page">
      <Link to="/courses" className="back-link">
        ← All courses
      </Link>
      <header className="detail-header" style={{ '--course-color': course.color }}>
        <div>
          <span className="course-code">{course.code}</span>
          <h1>{course.name}</h1>
          <p className="muted">Instructor: {course.instructor}</p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn" onClick={() => setEditing(true)}>
            Edit
          </button>
          <button type="button" className="btn btn-danger-outline" onClick={() => setDeleting(true)}>
            Delete
          </button>
        </div>
      </header>

      <section className="card">
        <h2>About this course</h2>
        <p>{course.description || <span className="muted">No description.</span>}</p>
        <div className="status-stats">
          {STATUSES.map((s) => (
            <span key={s} className="status-stat">
              {s}: <strong>{courseTasks.filter((t) => t.status === s).length}</strong>
            </span>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <h2>Tasks ({courseTasks.length})</h2>
          <button type="button" className="btn btn-primary" onClick={taskEditor.openCreate}>
            + Add task
          </button>
        </div>
        {courseTasks.length === 0 ? (
          <EmptyState icon="📝" title="No tasks for this course yet" />
        ) : (
          <ul className="task-list">
            {courseTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                showCourse={false}
                onStatusChange={setTaskStatus}
                onEdit={taskEditor.openEdit}
                onDelete={taskEditor.askDelete}
              />
            ))}
          </ul>
        )}
      </section>

      <Modal open={editing} title="Edit course" onClose={close}>
        {editing && <CourseForm initial={course} onSubmit={submit} onCancel={close} />}
      </Modal>
      <ConfirmModal
        open={deleting}
        title="Delete course?"
        message={`"${course.name}" and its ${courseTasks.length} task(s) will be permanently deleted.`}
        confirmLabel="Delete course"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
      {taskEditor.dialogs}
    </div>
  );
}

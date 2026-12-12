import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import ConfirmModal from '../components/ConfirmModal';
import CourseForm from '../components/CourseForm';
import Modal from '../components/Modal';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';

export default function CoursesPage() {
  const { courses, tasks, loading, error, reload, addCourse, editCourse, removeCourse } = useData();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const close = useCallback(() => setEditing(null), []);
  const cancelDelete = useCallback(() => setDeleting(null), []);

  if (loading) return <Loader label="Loading courses…" />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const submit = async (values) => {
    if (editing.id) await editCourse(editing.id, values);
    else await addCourse(values);
    setEditing(null);
  };

  const confirmDelete = async () => {
    await removeCourse(deleting.id);
    setDeleting(null);
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Courses</h1>
          <p className="muted">{courses.length} courses this semester</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setEditing({})}>
          + Add course
        </button>
      </header>

      {courses.length === 0 ? (
        <EmptyState icon="📚" title="No courses yet">
          <button type="button" className="btn btn-primary" onClick={() => setEditing({})}>
            Add your first course
          </button>
        </EmptyState>
      ) : (
        <ul className="course-grid">
          {courses.map((course) => {
            const courseTasks = tasks.filter((t) => t.courseId === course.id);
            const done = courseTasks.filter((t) => t.status === 'Completed').length;
            const pct = courseTasks.length ? Math.round((done / courseTasks.length) * 100) : 0;
            return (
              <li key={course.id} className="course-card" style={{ '--course-color': course.color }}>
                <Link to={`/courses/${course.id}`} className="course-card-body">
                  <span className="course-code">{course.code}</span>
                  <h3>{course.name}</h3>
                  <p className="muted small">{course.instructor}</p>
                  <div className="course-progress">
                    <div className="progress-track">
                      <span style={{ width: `${pct}%` }} />
                    </div>
                    <small>
                      {done}/{courseTasks.length} tasks done
                    </small>
                  </div>
                </Link>
                <div className="course-card-actions">
                  <button type="button" className="icon-btn" aria-label={`Edit ${course.name}`} onClick={() => setEditing(course)}>
                    ✎
                  </button>
                  <button type="button" className="icon-btn danger" aria-label={`Delete ${course.name}`} onClick={() => setDeleting(course)}>
                    🗑
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Modal open={editing !== null} title={editing?.id ? 'Edit course' : 'New course'} onClose={close}>
        {editing && <CourseForm initial={editing.id ? editing : undefined} onSubmit={submit} onCancel={close} />}
      </Modal>
      <ConfirmModal
        open={deleting !== null}
        title="Delete course?"
        message={
          deleting &&
          `"${deleting.name}" and its ${tasks.filter((t) => t.courseId === deleting.id).length} task(s) will be permanently deleted.`
        }
        confirmLabel="Delete course"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}

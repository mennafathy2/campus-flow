import { useState } from 'react';
import { Link } from 'react-router-dom';
import ConfirmModal from '../components/ConfirmModal';
import CourseForm from '../components/CourseForm';
import Modal from '../components/Modal';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';

export default function CoursesPage() {
  const { courses, tasks, loading, error, loadData, addCourse, editCourse, removeCourse } = useData();
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [deletingCourse, setDeletingCourse] = useState(null);

  if (loading) return <Loader label="Loading courses…" />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  const openAdd = () => {
    setEditingCourse(null);
    setShowForm(true);
  };

  const openEdit = (course) => {
    setEditingCourse(course);
    setShowForm(true);
  };

  const handleSave = async (values) => {
    if (editingCourse) {
      await editCourse(editingCourse.id, values);
    } else {
      await addCourse(values);
    }
    setShowForm(false);
  };

  const handleDelete = async () => {
    await removeCourse(deletingCourse.id);
    setDeletingCourse(null);
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Courses</h1>
          <p className="muted">{courses.length} courses</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          + Add course
        </button>
      </header>

      {courses.length === 0 ? (
        <EmptyState title="No courses yet" />
      ) : (
        <ul className="course-grid">
          {courses.map((course) => (
            <li key={course.id} className="course-card">
              <Link to={`/courses/${course.id}`} className="course-card-body">
                <span className="course-code">{course.code}</span>
                <h3>{course.name}</h3>
                <p className="muted small">{course.instructor}</p>
                <small className="muted">
                  {tasks.filter((t) => t.courseId === course.id).length} tasks
                </small>
              </Link>
              <div className="course-card-actions">
                <button type="button" className="icon-btn" title="Edit" onClick={() => openEdit(course)}>
                  ✎
                </button>
                <button type="button" className="icon-btn danger" title="Delete" onClick={() => setDeletingCourse(course)}>
                  🗑
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal open={showForm} title={editingCourse ? 'Edit course' : 'New course'} onClose={() => setShowForm(false)}>
        <CourseForm initial={editingCourse} onSubmit={handleSave} onCancel={() => setShowForm(false)} />
      </Modal>

      <ConfirmModal
        open={deletingCourse !== null}
        title="Delete course?"
        message={`"${deletingCourse?.name}" and all its tasks will be deleted.`}
        onConfirm={handleDelete}
        onCancel={() => setDeletingCourse(null)}
      />
    </div>
  );
}

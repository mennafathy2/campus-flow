import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ConfirmModal from '../components/ConfirmModal';
import CourseForm from '../components/CourseForm';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { EmptyState, ErrorState, Loader } from '../components/StateViews';
import { useData } from '../context/DataContext';

export default function CourseDetailsPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const {
    courses,
    tasks,
    loading,
    error,
    loadData,
    getCourse,
    editCourse,
    removeCourse,
    addTask,
    editTask,
    changeTaskStatus,
    removeTask,
  } = useData();

  const [showCourseForm, setShowCourseForm] = useState(false);
  const [deletingCourse, setDeletingCourse] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  if (loading) return <Loader label="Loading course…" />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  const course = getCourse(courseId);
  if (!course) {
    return (
      <EmptyState title="Course not found">
        <Link to="/courses" className="btn">
          Back to courses
        </Link>
      </EmptyState>
    );
  }

  const courseTasks = tasks.filter((t) => t.courseId === course.id);

  const handleSaveCourse = async (values) => {
    await editCourse(course.id, values);
    setShowCourseForm(false);
  };

  const handleDeleteCourse = async () => {
    await removeCourse(course.id);
    navigate('/courses');
  };

  const openAddTask = () => {
    setEditingTask(null);
    setShowTaskForm(true);
  };

  const openEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleSaveTask = async (values) => {
    if (editingTask) {
      await editTask(editingTask.id, values);
    } else {
      await addTask(values);
    }
    setShowTaskForm(false);
  };

  const handleDeleteTask = async () => {
    await removeTask(deletingTask.id);
    setDeletingTask(null);
  };

  return (
    <div className="page">
      <Link to="/courses" className="back-link">
        ← All courses
      </Link>
      <header className="detail-header">
        <div>
          <span className="course-code">{course.code}</span>
          <h1>{course.name}</h1>
          <p className="muted">Instructor: {course.instructor}</p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn" onClick={() => setShowCourseForm(true)}>
            Edit
          </button>
          <button type="button" className="btn btn-danger-outline" onClick={() => setDeletingCourse(true)}>
            Delete
          </button>
        </div>
      </header>

      <section className="card">
        <h2>Description</h2>
        <p>{course.description || 'No description.'}</p>
      </section>

      <section className="card">
        <div className="card-header">
          <h2>Tasks ({courseTasks.length})</h2>
          <button type="button" className="btn btn-primary" onClick={openAddTask}>
            + Add task
          </button>
        </div>
        {courseTasks.length === 0 ? (
          <EmptyState title="No tasks for this course yet" />
        ) : (
          <ul className="task-list">
            {courseTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onStatusChange={changeTaskStatus}
                onEdit={openEditTask}
                onDelete={setDeletingTask}
              />
            ))}
          </ul>
        )}
      </section>

      <Modal open={showCourseForm} title="Edit course" onClose={() => setShowCourseForm(false)}>
        <CourseForm initial={course} onSubmit={handleSaveCourse} onCancel={() => setShowCourseForm(false)} />
      </Modal>

      <ConfirmModal
        open={deletingCourse}
        title="Delete course?"
        message={`"${course.name}" and all its tasks will be deleted.`}
        onConfirm={handleDeleteCourse}
        onCancel={() => setDeletingCourse(false)}
      />

      <Modal open={showTaskForm} title={editingTask ? 'Edit task' : 'New task'} onClose={() => setShowTaskForm(false)}>
        <TaskForm
          initial={editingTask}
          courses={courses}
          defaultCourseId={course.id}
          onSubmit={handleSaveTask}
          onCancel={() => setShowTaskForm(false)}
        />
      </Modal>

      <ConfirmModal
        open={deletingTask !== null}
        title="Delete task?"
        message={`"${deletingTask?.title}" will be deleted.`}
        onConfirm={handleDeleteTask}
        onCancel={() => setDeletingTask(null)}
      />
    </div>
  );
}

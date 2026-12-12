import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getErrorMessage } from '../api/client';
import * as coursesApi from '../api/coursesApi';
import * as tasksApi from '../api/tasksApi';
import { useToast } from './ToastContext';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const toast = useToast();
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [courseList, taskList] = await Promise.all([coursesApi.getCourses(), tasksApi.getTasks()]);
      setCourses(courseList);
      setTasks(taskList);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  // Runs one API operation: success toast on success, error toast + rethrow on failure
  // so the calling form can stay open.
  const run = useCallback(
    async (operation, successMessage) => {
      try {
        const result = await operation();
        toast.success(successMessage);
        return result;
      } catch (err) {
        toast.error(getErrorMessage(err));
        throw err;
      }
    },
    [toast],
  );

  const addCourse = useCallback(
    (course) =>
      run(async () => {
        const created = await coursesApi.createCourse(course);
        setCourses((list) => [...list, created]);
        return created;
      }, 'Course added'),
    [run],
  );

  const editCourse = useCallback(
    (id, course) =>
      run(async () => {
        const updated = await coursesApi.updateCourse(id, { ...course, id });
        setCourses((list) => list.map((c) => (c.id === id ? updated : c)));
        return updated;
      }, 'Course updated'),
    [run],
  );

  // A course's tasks are deleted with it, so no task points at a missing course.
  const removeCourse = useCallback(
    (id) =>
      run(async () => {
        const courseTasks = tasks.filter((t) => t.courseId === id);
        await Promise.all(courseTasks.map((t) => tasksApi.deleteTask(t.id)));
        await coursesApi.deleteCourse(id);
        setTasks((list) => list.filter((t) => t.courseId !== id));
        setCourses((list) => list.filter((c) => c.id !== id));
      }, 'Course and its tasks deleted'),
    [run, tasks],
  );

  const addTask = useCallback(
    (task) =>
      run(async () => {
        const now = new Date().toISOString();
        const created = await tasksApi.createTask({ ...task, createdAt: now, updatedAt: now });
        setTasks((list) => [...list, created]);
        return created;
      }, 'Task added'),
    [run],
  );

  const editTask = useCallback(
    (id, task) =>
      run(async () => {
        const existing = tasks.find((t) => t.id === id);
        const updated = await tasksApi.updateTask(id, {
          ...existing,
          ...task,
          id,
          updatedAt: new Date().toISOString(),
        });
        setTasks((list) => list.map((t) => (t.id === id ? updated : t)));
        return updated;
      }, 'Task updated'),
    [run, tasks],
  );

  const setTaskStatus = useCallback(
    (id, status) =>
      run(async () => {
        const updated = await tasksApi.patchTask(id, { status, updatedAt: new Date().toISOString() });
        setTasks((list) => list.map((t) => (t.id === id ? updated : t)));
        return updated;
      }, `Status changed to "${status}"`),
    [run],
  );

  const removeTask = useCallback(
    (id) =>
      run(async () => {
        await tasksApi.deleteTask(id);
        setTasks((list) => list.filter((t) => t.id !== id));
      }, 'Task deleted'),
    [run],
  );

  const value = useMemo(
    () => ({
      courses,
      tasks,
      loading,
      error,
      reload: loadAll,
      getCourse: (id) => courses.find((c) => String(c.id) === String(id)),
      getTask: (id) => tasks.find((t) => String(t.id) === String(id)),
      addCourse,
      editCourse,
      removeCourse,
      addTask,
      editTask,
      setTaskStatus,
      removeTask,
    }),
    [courses, tasks, loading, error, loadAll, addCourse, editCourse, removeCourse, addTask, editTask, setTaskStatus, removeTask],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  return useContext(DataContext);
}

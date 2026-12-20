import { createContext, useContext, useEffect, useState } from 'react';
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

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const courseList = await coursesApi.getCourses();
      const taskList = await tasksApi.getTasks();
      setCourses(courseList);
      setTasks(taskList);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Courses

  const addCourse = async (course) => {
    try {
      const created = await coursesApi.createCourse(course);
      setCourses([...courses, created]);
      toast.success('Course added');
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  };

  const editCourse = async (id, course) => {
    try {
      const updated = await coursesApi.updateCourse(id, course);
      setCourses(courses.map((c) => (c.id === id ? updated : c)));
      toast.success('Course updated');
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  };

  // Deleting a course also deletes its tasks.
  const removeCourse = async (id) => {
    try {
      const courseTasks = tasks.filter((t) => t.courseId === id);
      for (const task of courseTasks) {
        await tasksApi.deleteTask(task.id);
      }
      await coursesApi.deleteCourse(id);
      setTasks(tasks.filter((t) => t.courseId !== id));
      setCourses(courses.filter((c) => c.id !== id));
      toast.success('Course deleted');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  // Tasks

  const addTask = async (task) => {
    try {
      const created = await tasksApi.createTask({ ...task, updatedAt: new Date().toISOString() });
      setTasks([...tasks, created]);
      toast.success('Task added');
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  };

  const editTask = async (id, task) => {
    try {
      const updated = await tasksApi.updateTask(id, { ...task, updatedAt: new Date().toISOString() });
      setTasks(tasks.map((t) => (t.id === id ? updated : t)));
      toast.success('Task updated');
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  };

  const changeTaskStatus = async (id, status) => {
    try {
      const updated = await tasksApi.patchTask(id, { status, updatedAt: new Date().toISOString() });
      setTasks(tasks.map((t) => (t.id === id ? updated : t)));
      toast.success('Status updated');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const removeTask = async (id) => {
    try {
      await tasksApi.deleteTask(id);
      setTasks(tasks.filter((t) => t.id !== id));
      toast.success('Task deleted');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const getCourse = (id) => courses.find((c) => String(c.id) === String(id));
  const getTask = (id) => tasks.find((t) => String(t.id) === String(id));

  const value = {
    courses,
    tasks,
    loading,
    error,
    loadData,
    getCourse,
    getTask,
    addCourse,
    editCourse,
    removeCourse,
    addTask,
    editTask,
    changeTaskStatus,
    removeTask,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  return useContext(DataContext);
}

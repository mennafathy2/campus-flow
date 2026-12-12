import { useEffect, useRef, useState } from 'react';
import { PRIORITIES, STATUSES } from '../utils/constants';
import { todayISO } from '../utils/dates';

export default function TaskForm({ initial, courses, defaultCourseId, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    title: '',
    description: '',
    courseId: defaultCourseId ?? courses[0]?.id ?? '',
    dueDate: todayISO(),
    priority: 'Medium',
    status: 'To Do',
    ...initial,
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current.focus();
  }, []);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const validate = () => {
    const next = {};
    if (!values.title.trim()) next.title = 'Title is required';
    if (values.courseId === '') next.courseId = 'Choose a course';
    if (!values.dueDate) next.dueDate = 'Due date is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await onSubmit({
        title: values.title.trim(),
        description: values.description.trim(),
        courseId: Number(values.courseId),
        dueDate: values.dueDate,
        priority: values.priority,
        status: values.status,
      });
    } catch {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label className="field">
        <span>Title *</span>
        <input ref={titleRef} name="title" value={values.title} onChange={change} placeholder="e.g. Usability test report" />
        {errors.title && <small className="field-error">{errors.title}</small>}
      </label>
      <label className="field">
        <span>Description</span>
        <textarea name="description" rows="3" value={values.description} onChange={change} />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Course *</span>
          <select name="courseId" value={values.courseId} onChange={change}>
            {courses.length === 0 && <option value="">Add a course first</option>}
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} — {c.name}
              </option>
            ))}
          </select>
          {errors.courseId && <small className="field-error">{errors.courseId}</small>}
        </label>
        <label className="field">
          <span>Due date *</span>
          <input type="date" name="dueDate" value={values.dueDate} onChange={change} />
          {errors.dueDate && <small className="field-error">{errors.dueDate}</small>}
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Priority</span>
          <select name="priority" value={values.priority} onChange={change}>
            {PRIORITIES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Status</span>
          <select name="status" value={values.status} onChange={change}>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving || courses.length === 0}>
          {saving ? 'Saving…' : initial ? 'Save changes' : 'Add task'}
        </button>
      </div>
    </form>
  );
}

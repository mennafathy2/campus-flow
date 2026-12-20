import { useEffect, useRef, useState } from 'react';
import { PRIORITIES, STATUSES } from '../utils/constants';
import { todayISO } from '../utils/dates';

export default function TaskForm({ initial, courses, defaultCourseId, onSubmit, onCancel }) {
  const [values, setValues] = useState(
    initial || {
      title: '',
      description: '',
      courseId: defaultCourseId || courses[0]?.id || '',
      dueDate: todayISO(),
      priority: 'Medium',
      status: 'To Do',
    },
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const titleRef = useRef(null);

  // Bonus: focus the title input when the form opens.
  useEffect(() => {
    titleRef.current.focus();
  }, []);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!values.title.trim()) newErrors.title = 'Title is required';
    if (!values.courseId) newErrors.courseId = 'Choose a course';
    if (!values.dueDate) newErrors.dueDate = 'Due date is required';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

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
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Title *</span>
        <input ref={titleRef} name="title" value={values.title} onChange={handleChange} />
        {errors.title && <small className="field-error">{errors.title}</small>}
      </label>
      <label className="field">
        <span>Description</span>
        <textarea name="description" rows="3" value={values.description} onChange={handleChange} />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Course *</span>
          <select name="courseId" value={values.courseId} onChange={handleChange}>
            {courses.length === 0 && <option value="">Add a course first</option>}
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} - {c.name}
              </option>
            ))}
          </select>
          {errors.courseId && <small className="field-error">{errors.courseId}</small>}
        </label>
        <label className="field">
          <span>Due date *</span>
          <input type="date" name="dueDate" value={values.dueDate} onChange={handleChange} />
          {errors.dueDate && <small className="field-error">{errors.dueDate}</small>}
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>Priority</span>
          <select name="priority" value={values.priority} onChange={handleChange}>
            {PRIORITIES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Status</span>
          <select name="status" value={values.status} onChange={handleChange}>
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
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </form>
  );
}

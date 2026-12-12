import { useEffect, useRef, useState } from 'react';
import { COURSE_COLORS } from '../utils/constants';

const EMPTY = { name: '', code: '', instructor: '', description: '', color: COURSE_COLORS[0] };

export default function CourseForm({ initial, onSubmit, onCancel }) {
  const [values, setValues] = useState({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Course name is required';
    if (!values.code.trim()) next.code = 'Course code is required';
    if (!values.instructor.trim()) next.instructor = 'Instructor is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await onSubmit({
        name: values.name.trim(),
        code: values.code.trim().toUpperCase(),
        instructor: values.instructor.trim(),
        description: values.description.trim(),
        color: values.color,
      });
    } catch {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label className="field">
        <span>Course name *</span>
        <input ref={nameRef} name="name" value={values.name} onChange={change} placeholder="e.g. Human-Computer Interaction" />
        {errors.name && <small className="field-error">{errors.name}</small>}
      </label>
      <div className="field-row">
        <label className="field">
          <span>Code *</span>
          <input name="code" value={values.code} onChange={change} placeholder="e.g. CS 340" />
          {errors.code && <small className="field-error">{errors.code}</small>}
        </label>
        <label className="field">
          <span>Instructor *</span>
          <input name="instructor" value={values.instructor} onChange={change} placeholder="e.g. Dr. Sara Hassan" />
          {errors.instructor && <small className="field-error">{errors.instructor}</small>}
        </label>
      </div>
      <label className="field">
        <span>Description</span>
        <textarea name="description" rows="3" value={values.description} onChange={change} />
      </label>
      <fieldset className="field">
        <span>Color</span>
        <div className="swatches">
          {COURSE_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={`swatch ${values.color === color ? 'selected' : ''}`}
              style={{ background: color }}
              aria-label={`Color ${color}`}
              aria-pressed={values.color === color}
              onClick={() => setValues({ ...values, color })}
            />
          ))}
        </div>
      </fieldset>
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : initial ? 'Save changes' : 'Add course'}
        </button>
      </div>
    </form>
  );
}

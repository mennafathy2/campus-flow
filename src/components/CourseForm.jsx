import { useEffect, useRef, useState } from 'react';

export default function CourseForm({ initial, onSubmit, onCancel }) {
  const [values, setValues] = useState(
    initial || { name: '', code: '', instructor: '', description: '' },
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const nameRef = useRef(null);

  // Bonus: focus the first input when the form opens.
  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!values.name.trim()) newErrors.name = 'Course name is required';
    if (!values.code.trim()) newErrors.code = 'Course code is required';
    if (!values.instructor.trim()) newErrors.instructor = 'Instructor is required';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSaving(true);
    try {
      await onSubmit({
        name: values.name.trim(),
        code: values.code.trim(),
        instructor: values.instructor.trim(),
        description: values.description.trim(),
      });
    } catch {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Course name *</span>
        <input ref={nameRef} name="name" value={values.name} onChange={handleChange} />
        {errors.name && <small className="field-error">{errors.name}</small>}
      </label>
      <div className="field-row">
        <label className="field">
          <span>Code *</span>
          <input name="code" value={values.code} onChange={handleChange} />
          {errors.code && <small className="field-error">{errors.code}</small>}
        </label>
        <label className="field">
          <span>Instructor *</span>
          <input name="instructor" value={values.instructor} onChange={handleChange} />
          {errors.instructor && <small className="field-error">{errors.instructor}</small>}
        </label>
      </div>
      <label className="field">
        <span>Description</span>
        <textarea name="description" rows="3" value={values.description} onChange={handleChange} />
      </label>
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </form>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ErrorState, Loader } from '../components/StateViews';
import { useProfile } from '../context/ProfileContext';
import { SORT_OPTIONS } from '../utils/constants';
import { initials } from '../utils/format';

const FIELDS = [
  { name: 'name', label: 'Full name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'university', label: 'University' },
  { name: 'major', label: 'Major' },
  { name: 'year', label: 'Academic year' },
];

const THEMES = [
  { value: 'light', label: 'Light', icon: '☀' },
  { value: 'dark', label: 'Dark', icon: '☾' },
  { value: 'system', label: 'System', icon: '🖥' },
];

function ProfileForm({ profile, onSave, onCancel }) {
  const [values, setValues] = useState(profile);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const firstRef = useRef(null);

  useEffect(() => {
    firstRef.current.focus();
  }, []);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) next.email = 'Enter a valid email';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      await onSave({ ...values, name: values.name.trim(), email: values.email.trim() });
    } catch {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field-grid">
        {FIELDS.map((f, i) => (
          <label key={f.name} className="field">
            <span>
              {f.label}
              {f.required && ' *'}
            </span>
            <input
              ref={i === 0 ? firstRef : undefined}
              name={f.name}
              type={f.type || 'text'}
              value={values[f.name] ?? ''}
              onChange={change}
            />
            {errors[f.name] && <small className="field-error">{errors[f.name]}</small>}
          </label>
        ))}
      </div>
      <label className="field">
        <span>Bio</span>
        <textarea name="bio" rows="3" value={values.bio ?? ''} onChange={change} />
      </label>
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save profile'}
        </button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const { profile, loading, error, reload, theme, saveProfile, savePreferences } = useProfile();
  const [editing, setEditing] = useState(false);

  if (loading) return <Loader label="Loading profile…" />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const save = async (values) => {
    await saveProfile(values);
    setEditing(false);
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Profile & Settings</h1>
          <p className="muted">Your details and how Campus Flow looks.</p>
        </div>
      </header>

      <section className="card">
        <div className="card-header">
          <h2>Profile</h2>
          {!editing && (
            <button type="button" className="btn" onClick={() => setEditing(true)}>
              Edit profile
            </button>
          )}
        </div>
        {editing ? (
          <ProfileForm profile={profile} onSave={save} onCancel={() => setEditing(false)} />
        ) : (
          <div className="profile-view">
            <span className="avatar avatar-lg">{initials(profile.name)}</span>
            <div>
              <h3>{profile.name}</h3>
              <p className="muted">{profile.email}</p>
              <dl className="details compact">
                {FIELDS.slice(2).map((f) => (
                  <div key={f.name}>
                    <dt>{f.label}</dt>
                    <dd>{profile[f.name] || '—'}</dd>
                  </div>
                ))}
              </dl>
              {profile.bio && <p>{profile.bio}</p>}
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <h2>Preferences</h2>
        <div className="pref-row">
          <div>
            <strong>Theme</strong>
            <p className="muted small">Choose how the app looks.</p>
          </div>
          <div className="segmented" role="radiogroup" aria-label="Theme">
            {THEMES.map((t) => (
              <button
                key={t.value}
                type="button"
                role="radio"
                aria-checked={theme === t.value}
                aria-pressed={theme === t.value}
                onClick={() => savePreferences({ theme: t.value })}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="pref-row">
          <div>
            <strong>Default task sorting</strong>
            <p className="muted small">Used on the Tasks page when no sort is chosen.</p>
          </div>
          <select
            aria-label="Default task sorting"
            value={profile.preferences?.defaultSort ?? 'dueDate-asc'}
            onChange={(e) => savePreferences({ defaultSort: e.target.value })}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </section>
    </div>
  );
}

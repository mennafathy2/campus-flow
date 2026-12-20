import { useEffect, useRef, useState } from 'react';
import { ErrorState, Loader } from '../components/StateViews';
import { useProfile } from '../context/ProfileContext';

function ProfileForm({ profile, onSave, onCancel }) {
  const [values, setValues] = useState(profile);
  const [error, setError] = useState('');
  const nameRef = useRef(null);

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!values.name.trim() || !values.email.trim()) {
      setError('Name and email are required');
      return;
    }
    try {
      await onSave(values);
    } catch {
      // the error toast is shown by the context
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field-grid">
        <label className="field">
          <span>Full name *</span>
          <input ref={nameRef} name="name" value={values.name} onChange={handleChange} />
        </label>
        <label className="field">
          <span>Email *</span>
          <input name="email" type="email" value={values.email} onChange={handleChange} />
        </label>
        <label className="field">
          <span>University</span>
          <input name="university" value={values.university} onChange={handleChange} />
        </label>
        <label className="field">
          <span>Major</span>
          <input name="major" value={values.major} onChange={handleChange} />
        </label>
        <label className="field">
          <span>Academic year</span>
          <input name="year" value={values.year} onChange={handleChange} />
        </label>
      </div>
      <label className="field">
        <span>Bio</span>
        <textarea name="bio" rows="3" value={values.bio} onChange={handleChange} />
      </label>
      {error && <small className="field-error">{error}</small>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          Save profile
        </button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const { profile, loading, error, loadProfile, theme, saveProfile, changeTheme } = useProfile();
  const [editing, setEditing] = useState(false);

  if (loading) return <Loader label="Loading profile…" />;
  if (error) return <ErrorState message={error} onRetry={loadProfile} />;

  const handleSave = async (values) => {
    await saveProfile(values);
    setEditing(false);
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Profile & Settings</h1>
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
          <ProfileForm profile={profile} onSave={handleSave} onCancel={() => setEditing(false)} />
        ) : (
          <div className="profile-view">
            <span className="avatar avatar-lg">{profile.name[0]}</span>
            <div>
              <h3>{profile.name}</h3>
              <p className="muted">{profile.email}</p>
              <dl className="details compact">
                <div>
                  <dt>University</dt>
                  <dd>{profile.university}</dd>
                </div>
                <div>
                  <dt>Major</dt>
                  <dd>{profile.major}</dd>
                </div>
                <div>
                  <dt>Academic year</dt>
                  <dd>{profile.year}</dd>
                </div>
              </dl>
              <p>{profile.bio}</p>
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <h2>Preferences</h2>
        <div className="pref-row">
          <strong>Theme</strong>
          <select value={theme} onChange={(e) => changeTheme(e.target.value)}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </section>
    </div>
  );
}

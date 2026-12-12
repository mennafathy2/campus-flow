import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getErrorMessage } from '../api/client';
import * as profileApi from '../api/profileApi';
import { useToast } from './ToastContext';

const ProfileContext = createContext(null);
const THEME_KEY = 'campus-flow-theme';

function resolveTheme(theme) {
  if (theme !== 'system') return theme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ProfileProvider({ children }) {
  const toast = useToast();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Cached locally so the saved theme shows before the API answers.
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'light');

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await profileApi.getProfile();
      setProfile(data);
      if (data.preferences?.theme) setTheme(data.preferences.theme);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    const apply = () => {
      document.documentElement.dataset.theme = resolveTheme(theme);
    };
    apply();
    if (theme !== 'system') return undefined;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);

  const saveProfile = useCallback(
    async (fields) => {
      try {
        const updated = await profileApi.updateProfile({ ...profile, ...fields });
        setProfile(updated);
        toast.success('Profile saved');
        return updated;
      } catch (err) {
        toast.error(getErrorMessage(err));
        throw err;
      }
    },
    [profile, toast],
  );

  const savePreferences = useCallback(
    async (changes) => {
      const previousTheme = theme;
      const preferences = { ...profile?.preferences, ...changes };
      if (changes.theme) setTheme(changes.theme);
      try {
        const updated = await profileApi.patchProfile({ preferences });
        setProfile(updated);
        toast.success('Preferences saved');
      } catch (err) {
        setTheme(previousTheme);
        toast.error(getErrorMessage(err));
      }
    },
    [profile, theme, toast],
  );

  const value = useMemo(
    () => ({ profile, loading, error, theme, reload: loadProfile, saveProfile, savePreferences }),
    [profile, loading, error, theme, loadProfile, saveProfile, savePreferences],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  return useContext(ProfileContext);
}

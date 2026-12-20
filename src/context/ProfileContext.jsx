import { createContext, useContext, useEffect, useState } from 'react';
import { getErrorMessage } from '../api/client';
import * as profileApi from '../api/profileApi';
import { useToast } from './ToastContext';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const toast = useToast();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await profileApi.getProfile();
      setProfile(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const theme = profile?.preferences?.theme || 'light';

  // Put the theme on <html> so the CSS can switch colors.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const saveProfile = async (fields) => {
    try {
      const updated = await profileApi.updateProfile({ ...profile, ...fields });
      setProfile(updated);
      toast.success('Profile saved');
    } catch (err) {
      toast.error(getErrorMessage(err));
      throw err;
    }
  };

  const changeTheme = async (newTheme) => {
    try {
      const updated = await profileApi.patchProfile({ preferences: { theme: newTheme } });
      setProfile(updated);
      toast.success('Theme changed');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const value = { profile, loading, error, theme, loadProfile, saveProfile, changeTheme };

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  return useContext(ProfileContext);
}

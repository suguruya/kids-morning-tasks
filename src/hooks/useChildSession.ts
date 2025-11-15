import { useCallback, useState } from 'react';
import type { ChildProfile } from '../types';
import { loadOrCreateChild, saveChildProfile } from '../lib/storage';

type ProfileUpdater = (profile: ChildProfile) => ChildProfile;

export const useChildSession = () => {
  const [profile, setProfile] = useState<ChildProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback((name: string, password: string) => {
    const trimmedName = name.trim();
    const trimmedPassword = password.trim();
    if (!trimmedName || !trimmedPassword) {
      setError('なまえとパスワードを入れてね');
      return;
    }
    setError(null);
    const child = loadOrCreateChild(trimmedName, trimmedPassword);
    setProfile(child);
  }, []);

  const updateProfile = useCallback((updater: ProfileUpdater) => {
    setProfile((prev) => {
      if (!prev) {
        return prev;
      }
      const nextProfile = updater(prev);
      saveChildProfile(nextProfile);
      return nextProfile;
    });
  }, []);

  const logout = useCallback(() => setProfile(null), []);

  return { profile, error, login, logout, updateProfile };
};

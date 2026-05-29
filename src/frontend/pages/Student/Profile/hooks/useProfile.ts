import { useEffect, useState } from 'react';

import {
  getMyProfile,
  updateProfile,
  submitProfile,
} from '../services/profile.service';

export default function useProfile() {
  const [profile, setProfile] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const loadProfile = async () => {
    const res = await getMyProfile();

    setProfile(res.data || {});
  };

  const saveProfile = async (data: any) => {
    setLoading(true);

    await updateProfile(data);

    await loadProfile();

    setLoading(false);
  };

  const submitMyProfile = async () => {
    setLoading(true);

    await submitProfile();

    await loadProfile();

    setLoading(false);
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return {
    profile,
    loading,

    saveProfile,
    submitMyProfile,
  };
}
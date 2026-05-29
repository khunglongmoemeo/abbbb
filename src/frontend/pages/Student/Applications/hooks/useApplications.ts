import { useEffect, useState } from 'react';

import {
  getUniversities,
  getMajors,
  getCombinations,
  getMyApplications,
  createApplication,
} from '../services/application.service';

export default function useApplications() {
  const [universities, setUniversities] = useState([]);
  const [majors, setMajors] = useState([]);
  const [combinations, setCombinations] = useState([]);

  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(false);

  // load universities
  const loadUniversities = async () => {
    const res = await getUniversities();
    setUniversities(res.data);
  };

  // load majors
  const loadMajors = async (universityId: number) => {
    const res = await getMajors(universityId);
    setMajors(res.data);
  };

  // load combinations
  const loadCombinations = async (majorId: number) => {
    const res = await getCombinations(majorId);
    setCombinations(res.data);
  };

  // load applications
  const loadApplications = async () => {
    const res = await getMyApplications();
    setApplications(res.data);
  };

  // create application
  const addApplication = async (data: any) => {
    setLoading(true);

    await createApplication(data);

    await loadApplications();

    setLoading(false);
  };

  useEffect(() => {
    loadUniversities();
    loadApplications();
  }, []);

  return {
    universities,
    majors,
    combinations,
    applications,
    loading,

    loadMajors,
    loadCombinations,
    addApplication,
  };
}
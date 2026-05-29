import { useEffect, useState } from 'react';

import { getMyResult } from '../services/result.service';

export default function useResult() {
  const [result, setResult] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const loadResult = async () => {
    setLoading(true);

    const res = await getMyResult();

    setResult(res.data || {});

    setLoading(false);
  };

  useEffect(() => {
    loadResult();
  }, []);

  return {
    result,
    loading,
  };
}
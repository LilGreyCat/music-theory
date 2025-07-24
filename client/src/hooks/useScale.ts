import { useState, useEffect } from 'react';
import { useSearchParams }     from 'react-router-dom';

export interface ScaleNote {
  name: string;
  role: string;
}

export interface ScaleResult {
  root:  string;
  mode:  string;
  notes: ScaleNote[];
}

/**
 * Fetches and returns the scale for a given tool based on URL params
 * @param toolName e.g. 'Scales' or 'Chords'
 */
export const useScale = (toolName: string) => {
  const [searchParams] = useSearchParams();
  const root  = searchParams.get(`root_${toolName}`)  || '';
  const mode  = searchParams.get(`mode_${toolName}`)  || '';
  
  const [scale,   setScale]   = useState<ScaleResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    if (!root || !mode) {
      setScale(null);
      return;
    }
    setLoading(true);
    setError(null);

    fetch(`/scale?root=${encodeURIComponent(root)}&mode=${encodeURIComponent(mode)}`)
      .then(res => {
        if (!res.ok) throw new Error(`Server ${res.status}`);
        return res.json() as Promise<ScaleResult>;
      })
      .then(data => setScale(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [root, mode]);

  return { scale, loading, error, root, mode };
}
import { useEffect, useState } from 'react';

export type ApiHealth = 'loading' | 'up' | 'down';

export function useApiHealth(): ApiHealth {
  const [health, setHealth] = useState<ApiHealth>('loading');

  useEffect(() => {
    fetch('/api/health')
      .then((response) => setHealth(response.ok ? 'up' : 'down'))
      .catch(() => setHealth('down'));
  }, []);

  return health;
}

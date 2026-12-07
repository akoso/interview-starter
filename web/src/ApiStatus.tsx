import { useApiHealth } from './useApiHealth';

export function ApiStatus() {
  const health = useApiHealth();

  if (health === 'loading') return <p>Checking the API…</p>;
  if (health === 'down') return <p role="alert">The API is not reachable. Is the server running?</p>;
  return <p>API is up.</p>;
}

import { render, screen } from '@testing-library/react';
import { afterEach, vi } from 'vitest';
import { ApiStatus } from './ApiStatus';

afterEach(() => vi.unstubAllGlobals());

it('shows that the API is up', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{"status":"ok"}')));

  render(<ApiStatus />);

  expect(await screen.findByText('API is up.')).toBeInTheDocument();
});

it('warns when the API is unreachable', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

  render(<ApiStatus />);

  expect(await screen.findByRole('alert')).toHaveTextContent('not reachable');
});

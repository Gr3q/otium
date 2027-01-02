import { beforeEach, expect, test, vi } from 'vitest';
import { resetHistoryTo } from '../app-navigation';

const { goto } = vi.hoisted(() => ({ goto: vi.fn() }));

vi.mock('$app/navigation', () => ({ goto }));

vi.mock('$app/state', () => ({
  page: {
    state: { depth: 0 },
    url: new URL('http://localhost/'),
  },
}));

beforeEach(() => {
  goto.mockReset();
  Reflect.deleteProperty(document, 'startViewTransition');
});

test('resets history directly when view transitions are unavailable', async () => {
  await resetHistoryTo('/', { transition: true });

  expect(goto).toHaveBeenCalledWith('/', { replace: true, state: { depth: 0 } });
});

test('runs the reset inside a view transition so intermediate routes are not painted', async () => {
  const startViewTransition = vi.fn((callback: () => Promise<void>) => ({
    updateCallbackDone: Promise.resolve(callback()),
  }));

  Object.defineProperty(document, 'startViewTransition', {
    configurable: true,
    value: startViewTransition,
  });

  await resetHistoryTo('/', { transition: true });

  expect(startViewTransition).toHaveBeenCalledOnce();
  expect(goto).toHaveBeenCalledOnce();
  expect(goto).toHaveBeenCalledWith('/', { replace: true, state: { depth: 0 } });
});

test('immediate resets bypass view transitions even when available', async () => {
  const startViewTransition = vi.fn(() => {
    throw new Error('view transition should not run for immediate resets');
  });

  Object.defineProperty(document, 'startViewTransition', {
    configurable: true,
    value: startViewTransition,
  });

  await resetHistoryTo('/', { transition: false });

  expect(startViewTransition).not.toHaveBeenCalled();
  expect(goto).toHaveBeenCalledOnce();
  expect(goto).toHaveBeenCalledWith('/', { replace: true, state: { depth: 0 } });
});

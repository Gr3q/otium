import { expect, test } from 'vitest';
import { planAuthNavigation, planInitialAuthNavigation } from '../auth-navigation';
import { AUTH_PATHS, READER_TAB_PATHS } from '../routes';

test('auth screens push forward and replace the current failure screen', () => {
  expect(planAuthNavigation({ kind: 'credentials' }, AUTH_PATHS.connect)).toEqual({
    path: AUTH_PATHS.credentials,
    type: 'push',
  });

  expect(planAuthNavigation({ kind: 'message' }, AUTH_PATHS.connect)).toEqual({
    path: AUTH_PATHS.message,
    type: 'push',
  });

  expect(planAuthNavigation({ kind: 'redirect' }, AUTH_PATHS.connect)).toEqual({
    path: AUTH_PATHS.redirect,
    type: 'push',
  });

  expect(planAuthNavigation({ kind: 'redirect' }, AUTH_PATHS.accounts)).toEqual({
    path: AUTH_PATHS.redirect,
    type: 'push',
  });

  expect(planAuthNavigation({ kind: 'redirect' }, AUTH_PATHS.message)).toEqual({
    path: AUTH_PATHS.redirect,
    type: 'replace',
  });

  expect(planAuthNavigation({ kind: 'message' }, AUTH_PATHS.credentials)).toEqual({
    path: AUTH_PATHS.message,
    type: 'replace',
  });

  expect(planAuthNavigation({ kind: 'message' }, AUTH_PATHS.redirect)).toEqual({
    path: AUTH_PATHS.message,
    type: 'replace',
  });

  expect(planAuthNavigation({ kind: 'credentials' }, AUTH_PATHS.message)).toEqual({
    path: AUTH_PATHS.credentials,
    type: 'replace',
  });
});

test('delayed auth completions reset with a view transition', () => {
  expect(planAuthNavigation({ kind: 'signed-in' }, AUTH_PATHS.redirect)).toEqual({
    path: READER_TAB_PATHS.feed,
    transition: true,
    type: 'reset',
  });

  expect(planAuthNavigation({ kind: 'signed-in' }, AUTH_PATHS.credentials)).toEqual({
    path: READER_TAB_PATHS.feed,
    transition: true,
    type: 'reset',
  });

  expect(planAuthNavigation({ kind: 'signed-in' }, AUTH_PATHS.accounts)).toEqual({
    path: READER_TAB_PATHS.feed,
    transition: true,
    type: 'reset',
  });
});

test('immediate user-initiated resets keep direct navigation', () => {
  expect(planAuthNavigation({ kind: 'signed-in' }, AUTH_PATHS.connect)).toEqual({
    path: READER_TAB_PATHS.feed,
    transition: false,
    type: 'reset',
  });

  expect(
    planAuthNavigation({ destination: 'accounts', kind: 'signed-out' }, READER_TAB_PATHS.later),
  ).toEqual({
    path: AUTH_PATHS.accounts,
    transition: false,
    type: 'reset',
  });

  expect(
    planAuthNavigation({ destination: 'connect', kind: 'signed-out' }, READER_TAB_PATHS.feed),
  ).toEqual({
    path: AUTH_PATHS.connect,
    transition: false,
    type: 'reset',
  });

  expect(
    planAuthNavigation({ kind: 'accounts', navigation: 'reset' }, AUTH_PATHS.credentials),
  ).toEqual({
    path: AUTH_PATHS.accounts,
    transition: false,
    type: 'reset',
  });

  expect(planAuthNavigation({ kind: 'connect', navigation: 'reset' }, AUTH_PATHS.connect)).toEqual({
    path: AUTH_PATHS.connect,
    transition: false,
    type: 'reset',
  });
});

test('server-change and cancellation transitions return or replace as needed', () => {
  expect(planAuthNavigation({ kind: 'connect', navigation: 'back' }, AUTH_PATHS.message)).toEqual({
    steps: 1,
    type: 'back',
  });

  expect(
    planAuthNavigation({ kind: 'connect', navigation: 'replace' }, AUTH_PATHS.message),
  ).toEqual({
    path: AUTH_PATHS.connect,
    type: 'replace',
  });

  expect(
    planAuthNavigation({ kind: 'accounts', navigation: 'back' }, AUTH_PATHS.credentials),
  ).toEqual({
    steps: 1,
    type: 'back',
  });
});

test('failed sign-out from a reader tab resets to the message screen', () => {
  expect(planAuthNavigation({ kind: 'message' }, READER_TAB_PATHS.feed)).toEqual({
    path: AUTH_PATHS.message,
    transition: true,
    type: 'reset',
  });
});

test('initial auth state routes to the matching landing screen', () => {
  expect(planInitialAuthNavigation({ kind: 'signed-in' }, READER_TAB_PATHS.feed)).toEqual({
    type: 'none',
  });

  expect(
    planInitialAuthNavigation({ kind: 'accounts', navigation: 'reset' }, READER_TAB_PATHS.feed),
  ).toEqual({
    path: AUTH_PATHS.accounts,
    type: 'replace',
  });

  expect(
    planInitialAuthNavigation({ kind: 'connect', navigation: 'reset' }, READER_TAB_PATHS.later),
  ).toEqual({
    path: AUTH_PATHS.connect,
    type: 'replace',
  });

  expect(
    planInitialAuthNavigation({ kind: 'connect', navigation: 'reset' }, AUTH_PATHS.connect),
  ).toEqual({ type: 'none' });

  expect(planInitialAuthNavigation({ kind: 'message' }, READER_TAB_PATHS.feed)).toEqual({
    path: AUTH_PATHS.message,
    type: 'replace',
  });

  expect(planInitialAuthNavigation({ kind: 'redirect' }, AUTH_PATHS.redirect)).toEqual({
    type: 'none',
  });

  expect(planInitialAuthNavigation({ kind: 'redirect' }, AUTH_PATHS.connect)).toEqual({
    path: AUTH_PATHS.redirect,
    type: 'push',
  });

  expect(planInitialAuthNavigation({ kind: 'redirect' }, AUTH_PATHS.accounts)).toEqual({
    path: AUTH_PATHS.redirect,
    type: 'push',
  });

  expect(planInitialAuthNavigation({ kind: 'redirect' }, READER_TAB_PATHS.feed)).toEqual({
    path: AUTH_PATHS.redirect,
    type: 'replace',
  });
});

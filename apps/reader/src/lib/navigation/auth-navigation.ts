import type { AuthEvent } from '../auth/auth-flow-types';
import { AUTH_PATHS, READER_TAB_PATHS, isReaderPath } from './routes';

type NavigationAction =
  | { readonly type: 'none' }
  | { readonly type: 'push'; readonly path: string }
  | { readonly type: 'replace'; readonly path: string }
  | { readonly type: 'back'; readonly steps: number }
  | { readonly type: 'reset'; readonly path: string; readonly transition: boolean };

const SHELL_RETURN_STEPS = 2;

const assertNever = (value: never): never => {
  throw new Error(`Unexpected navigation event: ${String(value)}`);
};

const planCredentialsNavigation = (currentPath: string): NavigationAction => {
  if (currentPath === AUTH_PATHS.credentials) {
    return { type: 'none' };
  }

  if (currentPath === AUTH_PATHS.message) {
    return { path: AUTH_PATHS.credentials, type: 'replace' };
  }

  return { path: AUTH_PATHS.credentials, type: 'push' };
};

const planMessageNavigation = (currentPath: string): NavigationAction => {
  if (currentPath === AUTH_PATHS.message) {
    return { type: 'none' };
  }

  if (isReaderPath(currentPath)) {
    return { path: AUTH_PATHS.message, transition: true, type: 'reset' };
  }

  if (currentPath === AUTH_PATHS.connect) {
    return { path: AUTH_PATHS.message, type: 'push' };
  }

  return { path: AUTH_PATHS.message, type: 'replace' };
};

const planRedirectNavigation = (currentPath: string): NavigationAction => {
  if (currentPath === AUTH_PATHS.redirect) {
    return { type: 'none' };
  }

  if (currentPath === AUTH_PATHS.connect || currentPath === AUTH_PATHS.accounts) {
    return { path: AUTH_PATHS.redirect, type: 'push' };
  }

  return { path: AUTH_PATHS.redirect, type: 'replace' };
};

const planConnectNavigation = (
  navigation: Extract<AuthEvent, { kind: 'connect' }>['navigation'],
): NavigationAction => {
  if (navigation === 'back') {
    return { steps: 1, type: 'back' };
  }

  if (navigation === 'reset') {
    return { path: AUTH_PATHS.connect, transition: false, type: 'reset' };
  }

  return { path: AUTH_PATHS.connect, type: 'replace' };
};

const planAuthNavigation = (event: AuthEvent, currentPath: string): NavigationAction => {
  switch (event.kind) {
    case 'none': {
      return { type: 'none' };
    }
    case 'credentials':
    case 'redirect': {
      return event.kind === 'redirect'
        ? planRedirectNavigation(currentPath)
        : planCredentialsNavigation(currentPath);
    }
    case 'message': {
      return planMessageNavigation(currentPath);
    }
    case 'signed-in': {
      return {
        path: READER_TAB_PATHS.feed,
        transition:
          currentPath === AUTH_PATHS.redirect ||
          currentPath === AUTH_PATHS.credentials ||
          currentPath === AUTH_PATHS.accounts,
        type: 'reset',
      };
    }
    case 'accounts': {
      return event.navigation === 'back'
        ? { steps: 1, type: 'back' }
        : { path: AUTH_PATHS.accounts, transition: false, type: 'reset' };
    }
    case 'connect': {
      return planConnectNavigation(event.navigation);
    }
    case 'signed-out': {
      return {
        path: event.destination === 'accounts' ? AUTH_PATHS.accounts : AUTH_PATHS.connect,
        transition: false,
        type: 'reset',
      };
    }
    case 'shell': {
      return { steps: SHELL_RETURN_STEPS, type: 'back' };
    }
    default: {
      return assertNever(event);
    }
  }
};

const isSignedInAuthPath = (path: string): boolean =>
  path === AUTH_PATHS.connect ||
  path === AUTH_PATHS.credentials ||
  path === AUTH_PATHS.message ||
  path === AUTH_PATHS.redirect;

const planInitialSignedIn = (currentPath: string): NavigationAction =>
  isSignedInAuthPath(currentPath)
    ? { path: READER_TAB_PATHS.feed, type: 'replace' }
    : { type: 'none' };

const planInitialAccounts = (currentPath: string): NavigationAction => {
  if (
    isReaderPath(currentPath) ||
    currentPath === AUTH_PATHS.credentials ||
    currentPath === AUTH_PATHS.message ||
    currentPath === AUTH_PATHS.redirect
  ) {
    return { path: AUTH_PATHS.accounts, type: 'replace' };
  }

  return { type: 'none' };
};

const planInitialConnect = (currentPath: string): NavigationAction => {
  if (currentPath === AUTH_PATHS.connect) {
    return { type: 'none' };
  }

  if (
    isReaderPath(currentPath) ||
    currentPath === AUTH_PATHS.accounts ||
    currentPath === AUTH_PATHS.credentials ||
    currentPath === AUTH_PATHS.message ||
    currentPath === AUTH_PATHS.redirect
  ) {
    return { path: AUTH_PATHS.connect, type: 'replace' };
  }

  return { type: 'none' };
};

const planInitialRedirect = (currentPath: string): NavigationAction => {
  if (currentPath === AUTH_PATHS.redirect) {
    return { type: 'none' };
  }

  if (currentPath === AUTH_PATHS.connect || currentPath === AUTH_PATHS.accounts) {
    return { path: AUTH_PATHS.redirect, type: 'push' };
  }

  return { path: AUTH_PATHS.redirect, type: 'replace' };
};

const planInitialAuthNavigation = (event: AuthEvent, currentPath: string): NavigationAction => {
  switch (event.kind) {
    case 'signed-in': {
      return planInitialSignedIn(currentPath);
    }
    case 'accounts': {
      return planInitialAccounts(currentPath);
    }
    case 'connect': {
      return planInitialConnect(currentPath);
    }
    case 'message': {
      return currentPath === AUTH_PATHS.message
        ? { type: 'none' }
        : { path: AUTH_PATHS.message, type: 'replace' };
    }
    case 'redirect': {
      return planInitialRedirect(currentPath);
    }
    case 'none':
    case 'credentials':
    case 'shell':
    case 'signed-out': {
      return { type: 'none' };
    }
    default: {
      return assertNever(event);
    }
  }
};

export { planAuthNavigation, planInitialAuthNavigation };
export type { NavigationAction };

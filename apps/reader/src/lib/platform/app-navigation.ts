import { goto } from '$app/navigation';
import { page } from '$app/state';
import type { AuthEvent, TabDestination } from '../auth/auth-flow-types';
import { planAuthNavigation, planInitialAuthNavigation } from '../navigation/auth-navigation';
import type { NavigationAction } from '../navigation/auth-navigation';
import { AUTH_PATHS, READER_TAB_PATHS, planTabNavigation } from '../navigation/routes';
import { pageStateDepth, pageStateOverlay } from '../navigation/state';
import type { AppOverlay } from '../navigation/state';

const pageChangeListeners = new Set<() => void>();

const notifyPageChanged = (): void => {
  for (const listener of pageChangeListeners) {
    listener();
  }
};

const onPageChanged = (listener: () => void): (() => void) => {
  pageChangeListeners.add(listener);

  return () => {
    pageChangeListeners.delete(listener);
  };
};

const currentDepth = (): number => pageStateDepth(page.state);

const pushRoute = async (path: string): Promise<void> => {
  await goto(path, { state: { depth: currentDepth() + 1 } });
};

const replaceRoute = async (path: string): Promise<void> => {
  await goto(path, { replace: true, state: { depth: currentDepth() } });
};

const performHistoryReset = async (path: string): Promise<void> => {
  const depth = currentDepth();

  if (depth > 0) {
    await new Promise<void>((resolve) => {
      const stop = onPageChanged(() => {
        if (currentDepth() === 0) {
          stop();
          resolve();
        }
      });

      globalThis.history.go(-depth);
    });
  }

  await goto(path, { replace: true, state: { depth: 0 } });
};

const resetHistoryTo = async (
  path: string,
  options: { readonly transition: boolean },
): Promise<void> => {
  if (!options.transition || typeof document.startViewTransition !== 'function') {
    await performHistoryReset(path);
    return;
  }

  // Hold the outgoing screen while the reset passes through the previous auth route.
  const transition = document.startViewTransition(() => performHistoryReset(path));

  await transition.updateCallbackDone;
};

const runNavigationAction = async (action: NavigationAction): Promise<void> => {
  switch (action.type) {
    case 'none': {
      return;
    }
    case 'push': {
      await pushRoute(action.path);
      return;
    }
    case 'replace': {
      await replaceRoute(action.path);
      return;
    }
    case 'back': {
      globalThis.history.go(-action.steps);
      return;
    }
    case 'reset': {
      await resetHistoryTo(action.path, { transition: action.transition });
    }
  }
};

const applyAuthEvent = async (event: AuthEvent): Promise<void> => {
  await runNavigationAction(planAuthNavigation(event, page.url.pathname));
};

const applyInitialAuthEvent = async (event: AuthEvent, landingPath?: string): Promise<void> => {
  if (
    event.kind === 'redirect' &&
    landingPath !== undefined &&
    page.url.pathname !== AUTH_PATHS.redirect
  ) {
    await replaceRoute(landingPath);
  }

  await runNavigationAction(planInitialAuthNavigation(event, page.url.pathname));
};

const goBackOrReplace = async (path: string): Promise<void> => {
  if (currentDepth() > 0) {
    globalThis.history.back();
    return;
  }

  await replaceRoute(path);
};

const applyTabNavigation = async (
  current: TabDestination,
  destination: TabDestination,
): Promise<void> => {
  switch (planTabNavigation(current, destination)) {
    case 'none': {
      return;
    }
    case 'push': {
      await pushRoute(READER_TAB_PATHS[destination]);
      return;
    }
    case 'replace': {
      await replaceRoute(READER_TAB_PATHS[destination]);
      return;
    }
    case 'back': {
      await goBackOrReplace(READER_TAB_PATHS[destination]);
    }
  }
};

const currentOverlay = (): AppOverlay | undefined => pageStateOverlay(page.state);

const replaceOverlayWithRoute = async (path: string): Promise<void> => {
  const depth = currentDepth();

  if (currentOverlay() === undefined) {
    await replaceRoute(path);
    return;
  }

  await new Promise<void>((resolve) => {
    const stop = onPageChanged(() => {
      if (currentDepth() < depth && currentOverlay() === undefined) {
        stop();
        resolve();
      }
    });

    globalThis.history.back();
  });

  await pushRoute(path);
};

const openOverlay = async (overlay: AppOverlay): Promise<void> => {
  await goto(page.url.href, {
    shallow: true,
    state: { depth: currentDepth() + 1, overlay },
  });
};

const dismissOverlay = (): void => {
  globalThis.history.back();
};

export {
  applyAuthEvent,
  applyInitialAuthEvent,
  applyTabNavigation,
  currentOverlay,
  dismissOverlay,
  goBackOrReplace,
  notifyPageChanged,
  openOverlay,
  pushRoute,
  replaceOverlayWithRoute,
  replaceRoute,
  resetHistoryTo,
};

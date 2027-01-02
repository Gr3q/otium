<script lang="ts">
  import { onMount } from 'svelte';
  import { useAuthFlow } from '../../../lib/auth/auth-flow-context';
  import type { CredentialsState } from '../../../lib/auth/auth-flow-types';
  import type { CredentialValues } from '../../../lib/auth/types';
  import AuthScreen from '../../../lib/components/auth/auth-screen.svelte';
  import CredentialsForm from '../../../lib/components/auth/credentials-form.svelte';
  import { i18n } from '../../../lib/i18n';
  import { authLandingPath } from '../../../lib/navigation/routes';
  import { applyAuthEvent, replaceRoute } from '../../../lib/platform/app-navigation';

  const flow = useAuthFlow();
  // Keep the last rendered form while sign-in clears flow state so the transition captures it.
  let lastCredentials = $state<CredentialsState>();
  const credentials = $derived(flow.credentials ?? lastCredentials);

  $effect(() => {
    if (flow.credentials !== undefined) {
      lastCredentials = flow.credentials;
    }
  });

  const backLabel = $derived(
    flow.authContext?.serviceId === 'local' ? $i18n.t('common.back') : undefined,
  );

  const submit = (values: CredentialValues): void => {
    void (async () => {
      const event = await flow.submitCredentials(values);
      await applyAuthEvent(event);
    })();
  };

  const changeServer = (): void => {
    const event = flow.changeServer();
    void applyAuthEvent(event);
  };

  onMount(() => {
    if (flow.credentials === undefined) {
      void replaceRoute(authLandingPath(flow.snapshot.accounts));
    }
  });
</script>

{#if credentials !== undefined}
  <AuthScreen
    copy={credentials.help ?? $i18n.t('auth.credentials.copy')}
    title={$i18n.t('auth.credentials.title')}
  >
    {#key credentials.attemptId}
      <CredentialsForm
        {backLabel}
        busy={credentials.busy}
        error={credentials.error}
        fields={credentials.fields}
        initialValues={credentials.initialValues}
        onback={changeServer}
        onsubmit={submit}
      />
    {/key}
  </AuthScreen>
{/if}

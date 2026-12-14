import { createAuthClient } from "better-auth/vue";
import type { RouteLocationRaw } from "vue-router";

export function useAuth() {
  const url = useRequestURL();
  const headers = import.meta.server
    ? useRequestHeaders(["cookie"])
    : undefined;

  const authClient = createAuthClient({
    baseURL: url.origin,
    fetchOptions: { headers },
  });

  type Session = typeof authClient.$Infer.Session.session;
  type User = typeof authClient.$Infer.Session.user;

  const session = useState<Session | null>("auth:session", () => null);
  const user = useState<User | null>("auth:user", () => null);

  const sessionFetching = import.meta.server
    ? ref(false)
    : useState("auth:sessionFetching", () => false);

  const fetchSession = async () => {
    if (sessionFetching.value) {
      return;
    }
    sessionFetching.value = true;
    const { data } = await authClient.getSession();
    session.value = data?.session ?? null;
    user.value = data?.user ?? null;
    sessionFetching.value = false;
    return data;
  };

  if (import.meta.client) {
    authClient.$store.listen("$sessionSignal", async (signal) => {
      if (signal) return;
      await fetchSession();
    });
  }

  const logout = async ({
    redirectTo,
  }: { redirectTo?: RouteLocationRaw } = {}) => {
    await authClient.signOut();
    if (redirectTo) {
      await navigateTo(redirectTo);
    }
  };

  return {
    signIn: authClient.signIn,
    signUp: authClient.signUp,
    logout,
    session,
    user,
    loggedIn: computed(() => session.value),
    fetchSession,
  };
}

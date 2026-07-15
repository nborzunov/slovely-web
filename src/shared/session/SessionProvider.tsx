import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { api } from "../api/client";
import type { TokenPair, UserMe } from "../api/types";
import { sessionController } from "./session-controller";

type SessionState = {
  state: "restoring" | "signed-out" | "signed-in";
  user: UserMe | null;
  message: string | null;
  establish: (tokens: TokenPair) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
};

const Context = createContext<SessionState | null>(null);

export function SessionProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<SessionState["state"]>("restoring");
  const [user, setUser] = useState<UserMe | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const refreshUser = useCallback(async () => {
    const next = await api.me();
    setUser(next);
    setState("signed-in");
  }, []);

  const establish = useCallback(
    async (tokens: TokenPair) => {
      sessionController.establish(tokens);
      await refreshUser();
      setMessage(null);
    },
    [refreshUser],
  );

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      /* Local logout always wins. */
    }
    sessionController.clear();
    setUser(null);
    setState("signed-out");
  }, []);

  useEffect(() => {
    const unsubscribe = sessionController.subscribe(() => {
      setUser(null);
      setMessage("sessionExpired");
      setState("signed-out");
    });
    void sessionController
      .refresh(false)
      .then(refreshUser)
      .catch(() => setState("signed-out"));
    return unsubscribe;
  }, [refreshUser]);

  const value = useMemo(
    () => ({ state, user, message, establish, logout, refreshUser }),
    [state, user, message, establish, logout, refreshUser],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useSession() {
  const value = useContext(Context);
  if (!value) throw new Error("useSession must be used inside SessionProvider");
  return value;
}

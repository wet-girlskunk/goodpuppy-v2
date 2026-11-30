import { createContext, useContext, useMemo, useState } from "react";

type Status = "loading" | "signed_out" | "signed_in";

type SessionCtx = {
  status: Status;
  hasGroup: boolean;
  login: (identity: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => void;
};

const Ctx = createContext<SessionCtx | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<Status>("signed_out");
  const [hasGroup, setHasGroup] = useState(false);

  const value = useMemo<SessionCtx>(
    () => ({
      status,
      hasGroup,
      login: async (identity, password) => {
        // eventually make api call
        setStatus("signed_in");
      },
      signup: async (email, password, name) => {
        // eventually make api call
        setStatus("signed_in");
      },
      signOut: () => setStatus("signed_out"),
    }),
    [status, hasGroup],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSession() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
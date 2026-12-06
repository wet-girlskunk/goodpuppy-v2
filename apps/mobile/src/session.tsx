import { createContext, useContext, useMemo, useState, useEffect } from "react";
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import { SUPPORTED_TAB_BAR_MINIMIZE_BEHAVIORS } from "expo-router/build/native-tabs/types.js";

type Status = "loading" | "signed_out" | "signed_in";

type SessionCtx = {
  status: Status;
  hasGroup: boolean;
  login: (identity: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => void;
  deleteAccount: (password:string) =>Promise<void>;
  requestPasswordReset: (email:string) => Promise<void>;
  confirmPasswordReset: (token:string, password:string) => Promise<void>;
};

const TOKEN_KEY = "gp_token";
const API_URL = "http://172.27.17.147:3000" // eventually pull from a file
// api.goodpuppy.app vs goodpuppy.app/api ? 

export async function saveToken(token: string) {
  if (Platform.OS === "web") {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    await SecureStore.setItemAsync(TOKEN_KEY, token)
    //i was wrong about this being fully cross platform
    //securestore.setitemasync SHHOULD -> localstorage.setitem on web
    //but it sems to,, not? okay i guess. workaround-y but worth building for mobile now
    //instead of when everyone goes 'where mobile app ??'
  }
}
export async function loadToken() {
  if (Platform.OS == "web") return localStorage.getItem(TOKEN_KEY);
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function clearToken() {
  if (Platform.OS === "web") {
    localStorage.removeItem(TOKEN_KEY);
  } else {
    await SecureStore.deleteItemAsync(TOKEN_KEY)
  }
}


const Ctx = createContext<SessionCtx | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  // we should use loading instead of signed out here right?
  // otherwise it shows welcome on first load, was bugging me
  const [status, setStatus] = useState<Status>("loading");
  const [hasGroup, setHasGroup] = useState(false);

  //if gp_token present go home
  useEffect(() => {
      let interval: ReturnType<typeof setInterval>;

      async function attemptRefresh(){
        const token = await loadToken();
        if (!token) { setStatus("signed_out"); return; }

        //get up-to-date token, since we already have one
        const res = await fetch(`${API_URL}/api/account/refresh`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) { //token not valid, do not progress do not pass go
          await clearToken();
          console.log("tokencleared");
          setStatus("signed_out");
          return;
        }
        const data = await res.json();
        await saveToken(data.token);
        setStatus("signed_in"); //pass go and collect £200 
      }
    
      attemptRefresh();
      interval = setInterval(attemptRefresh, 15*60*1000);
      return () => clearInterval(interval);
  }, []);

  const value = useMemo<SessionCtx>(
    () => ({
      status,
      hasGroup,
      login: async (identity, password) => {
        // make api call
        const res = await fetch(`${API_URL}/api/account/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identity, password }),
        });
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error ?? "login_faield");
        }
        const retData = await res.json();
        await saveToken(retData.token);
        setStatus("signed_in");
      },
      signup: async (email, password, name) => {
        // make api call
        const res = await fetch(`${API_URL}/api/account/signup`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email, password, passwordConfirm: password, name, avatar_key: "", lang: "en" })
        });
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error ?? "signup_failed");
        }

        const data = await res.json();
        await saveToken(data.token);
        setStatus("signed_in");
      },
      signOut: async () => {
        await clearToken();
        setStatus("signed_out");
      },
      deleteAccount: async(password) =>{
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/users/me`,{
          method:"DELETE",
          headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
          body: JSON.stringify({password: password})
        });
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error ??"delete_account_failed");
        }
        await clearToken();
        setStatus("signed_out");
      },
      requestPasswordReset: async(email) => {
        const res = await fetch(`${API_URL}/api/account/reset-password/request`, {
          method: "POST",
          headers: {"Content-Type":"application/json"},
          body: JSON.stringify({email: email})
        });
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error ?? "request_password_reset_failed")
        }
      },
      confirmPasswordReset: async(token, password) => {
        const res = await fetch(`${API_URL}/api/account/reset-password/confirm`, {
          method: "POST",
          headers: {"Content-Type":"application/json"},
          body:JSON.stringify({token: token, password: password, passwordConfirm: password})
        });
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error ?? "password_reset_failed")
        }
      }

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
import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { useSession } from "./session";
import { LedgerEntry, LedgerType, LedgerTotal, ledger } from "@goodpuppy/shared";
import { loadToken } from "./session";
import { useGroups } from "./groups";
//172.27.17.147
const API_URL = __DEV__? "http://172.27.17.147:3000":"";

type LedgersCtx = {
    entries: LedgerEntry[] | null;
    loading: boolean;
    refetchLedger: (latest?: number) => Promise<void>;
    refetchTotals: () => Promise<void>;
    givePoints: (givenTo: string, amount: number, reason: string) => Promise<LedgerEntry>;
    totals: LedgerTotal[] | null;
}

const Ctx = createContext<LedgersCtx | null>(null);

export function LedgersProvider({ children }: { children: React.ReactNode }) {
    const { status } = useSession();
    const { memberships, activeGroupId } = useGroups();
    const [entries, setEntries] = useState<LedgerEntry[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [totals, setTotals] = useState<LedgerTotal[] | null>(null);

    const POLL_INTERVAL = __DEV__ ? 15 * 1000 : 60 * 1000;

    const refetchLedger = useCallback(async (latest?: number) => {
        if (status !== "signed_in" || !activeGroupId) {
            setEntries(null);
            return;
        }
        setLoading(true);
        try {
            const token = await loadToken();
            const base = typeof window !== "undefined" && window.location ? window.location.origin : undefined;
            const url = new URL(`${API_URL}/api/ledger`, base);
            url.searchParams.set("group", activeGroupId);
            if (latest !== undefined) url.searchParams.set("latest", latest.toString()); // easier this way as latest can be null

            const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
            if (!res.ok) throw new Error("fetch_ledgers_failed");
            const data = await res.json();
            setEntries(data.ledgerEntries);
        } finally { setLoading(false); }
    }, [status, activeGroupId]);

    const refetchTotals = useCallback(async () => {
        if (status !== "signed_in" || !activeGroupId) {
            setTotals(null);
            return;
        }
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/ledger/totals?group=${activeGroupId}`, { headers: { Authorization: `Bearer ${token}` } })
        if (!res.ok) throw new Error("fetch_totals_failed");
        const data = await res.json();
        setTotals(data.totals);
    }, [status, activeGroupId]);

    const givePoints = useCallback(async (givenTo: string, amount: number, reason: string) => { //fixed uses type="given" as all details except givenTo are inferred 4 redemptions
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/ledger`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ groupId: activeGroupId, givenTo, amount, reason, type: "given" })
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "give_points_failed")
        }
        const data = await res.json();
        setEntries((prev) => prev ? [data.ledgerEntry, ...prev] : [data.ledgerEntry]);
        refetchTotals();
        return data.ledgerEntry;
    }, [activeGroupId, refetchTotals]);

    /*const getIndividualTotal = useCallback() =>{
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/ledger/total`,{headers:{Authorization:`Bearer ${token}`}, body:JSON.stringify({groudId:activeGroupId})});
        if (!res.ok) {
            return
        }
    }*/



    /*const redeemReward = useCallback(async(rewardId: string)=>{*/
    useEffect(() => {
        let totalsInterval: ReturnType<typeof setInterval>;
        let ledgerInterval: ReturnType<typeof setInterval>;
        setEntries(null);
        setTotals(null);
        refetchLedger();
        refetchTotals();
        totalsInterval = setInterval(refetchTotals, POLL_INTERVAL);
        ledgerInterval = setInterval(refetchLedger, POLL_INTERVAL);

        return () => {
            clearInterval(totalsInterval);
            clearInterval(ledgerInterval);
            //must clear on each return, otherwise activeGroupId ends up unset and clears whole page
        }
    }, [refetchLedger, refetchTotals]);

    return (<Ctx.Provider value={{ entries, refetchLedger, givePoints, loading, refetchTotals, totals }}>{children}</Ctx.Provider>)
}
export function useLedgers() {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error("useledgers must be used within ledger provider");
    return ctx;
}
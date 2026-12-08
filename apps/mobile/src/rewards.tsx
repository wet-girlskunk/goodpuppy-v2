import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { loadToken, useSession } from "./session";
import { LedgerEntry, Redemption, RewardSummary } from "@goodpuppy/shared";
import { useGroups } from "./groups";
import { useLedgers } from "./ledgers";
import { LEDGER_ITEMS_SHOWN_ON_DASHBOARD } from "../app/(app)/components/dashboard";

const API_URL = __DEV__? "http://172.27.17.147:3000":"";

type RewardsCtx = {
    rewards: RewardSummary[] | null;
    loading: boolean;
    refetchRewards: () => Promise<void>;
    createReward: (title: string, description: string, price: number) => Promise<RewardSummary>;
    redeemReward: (rewardId: string) => Promise<{ ledgerEntry: LedgerEntry, redemption: Redemption }>;
    updateReward: (rewardId: string, title: string, description: string, price: number) => Promise<RewardSummary>;
    deleteReward: (rewardId: string) => Promise<void>;
}

const Ctx = createContext<RewardsCtx | null>(null);

export function RewardsProvider({ children }: { children: React.ReactNode }) {
    const { status } = useSession();
    const { activeGroupId, activeMembership } = useGroups();
    const [rewards, setRewards] = useState<RewardSummary[] | null>(null);
    const [loading, setLoading] = useState(false);
    const { refetchLedger, refetchTotals } = useLedgers();
    const POLL_INTERVAL = __DEV__ ? 15 * 1000 : 60 * 1000;

    const refetchRewards = useCallback(async () => {
        if (status !== "signed_in" || !activeGroupId) {
            setRewards(null);
            return
        }

        setLoading(true);
        try {
            const token = await loadToken();
            const res = await fetch(`${API_URL}/api/rewards?group=${activeGroupId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (!res.ok) throw new Error("fetch_rewards_failed");
            const data = await res.json();
            setRewards(data.rewards);
        } finally { setLoading(false); }
    }, [status, activeGroupId]);

    const createReward = useCallback(async (title: string, description: string, price: number) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/rewards`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ groupId: activeGroupId, title, description, price })
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "create_reward_failed")
        }
        const data = await res.json();
        setRewards((prev) => prev ? [data.reward, ...prev] : [data.reward]);
        return data.reward;
    }, [activeGroupId, activeMembership]);

    useEffect(() => {
        refetchRewards();
        let interval: ReturnType<typeof setInterval>;

        interval = setInterval(refetchRewards, POLL_INTERVAL);
        return () => { clearInterval(interval) }
    }, [refetchRewards]);

    const redeemReward = useCallback(async (rewardId: string) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/rewards/${rewardId}/redeem`, {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "redeem_failed");
        }
        await refetchTotals();
        await refetchLedger(LEDGER_ITEMS_SHOWN_ON_DASHBOARD)
        return res.json();
    }, [refetchTotals]);

    const updateReward = useCallback(async (rewardId: string, title: string, description: string, price: number) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/rewards/${rewardId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ title: title, description: description, price: price })
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "update_reward_failed");
        }
        const data = await res.json();
        setRewards((prev) => prev ? prev.map((r) => r.rewardId === rewardId ? { ...r, ...data.reward } : r) : prev);
        return data.reward;
    }, []);

    const deleteReward = useCallback(async (rewardId: string) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/rewards/${rewardId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "delete_reward_failed");
        }
        setRewards((prev) => prev ? prev.filter((r) => r.rewardId !== rewardId) : prev);
    }, [])

    return (<Ctx.Provider value={{ refetchRewards, rewards, loading, createReward, redeemReward, updateReward, deleteReward }}>{children}</Ctx.Provider>)
}

export function useRewards() {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error("userewards must be used inside rewardsprovider");
    return ctx;
}
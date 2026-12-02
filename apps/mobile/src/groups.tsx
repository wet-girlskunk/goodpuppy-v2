import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { useSession } from "./session";
import { Group, GroupMembership, GroupMembershipSummary, Role } from "@goodpuppy/shared";
import { getToken } from "./session";

const API_URL = "http://172.27.17.147:3000";

type GroupsCtx = {
    memberships: GroupMembershipSummary[] | null;
    loading: boolean;
    refetch: () => Promise<void>;
    createGroup: (name: string, displayName: string, role: Role) => Promise<Group>;
    activeGroupId: string;
    setActiveGroupId: (groupId: string) => void;
    activeGroup: GroupMembershipSummary | null;
}

const Ctx = createContext<GroupsCtx | null>(null);

export function GroupsProvider({ children }: { children: React.ReactNode }) {
    const { status } = useSession();
    const [memberships, setMemberships] = useState<GroupMembershipSummary[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [activeGroupId, setActiveGroupId] = useState(""); // TODO: load from local storage // user record

    const refetch = useCallback(async () => {
        if (status !== "signed_in") return;
        setLoading(true);
        try {
            const token = await getToken();
            const res = await fetch(`${API_URL}/api/groups`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (!res.ok) throw new Error("fetch_groups_failed");
            const data = await res.json();
            setMemberships(data.groups);
        } finally {
            setLoading(false);
        }
    }, [status]);

    useEffect(() => {
        if (status === "signed_in") refetch();
        if (status === "signed_out") setMemberships(null);
    }, [status, refetch]);

    const createGroup = useCallback(async (name: string, displayName: string, role: Role) => {
        const token = await getToken();
        const res = await fetch(`${API_URL}/api/groups`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ name, currency: "puppypoints", displayName, role }),
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "create_group_failed");
        }
        const data = await res.json();
        //setGroups((prev) => (prev ? [...prev, data.group]:[data.group]));
        return data.group;
    }, []);

    const activeGroup = memberships?.find((m) => m.groupId == activeGroupId) || null;

    return (
        <Ctx.Provider value={{ memberships, loading, refetch, createGroup, activeGroupId, setActiveGroupId, activeGroup }}>{children}</Ctx.Provider>
    )
}

export function useGroups() {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error("usegroups must be used within groups provider");
    return ctx;
}
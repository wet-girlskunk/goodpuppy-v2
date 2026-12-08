import { createContext, useContext, useState, useCallback, useEffect, useMemo } from "react";
import { useSession } from "./session";
import { Group, GroupMembership, GroupMembershipSummary, Role, PetLabel } from "@goodpuppy/shared";
import { loadToken } from "./session";
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const API_URL = "http://172.27.17.147:3000";

const ACTIVE_GROUP_KEY = "gp_selected_dynamic";

type GroupsCtx = {
    memberships: GroupMembershipSummary[] | null;
    loading: boolean;
    refetch: () => Promise<void>;
    createGroup: (name: string, displayName: string, role: Role, petLabel: PetLabel) => Promise<Group>;
    activeGroupId: string;
    saveActiveGroup: (groupId: string) => void;
    activeGroup: GroupMembershipSummary | null;
    joinGroup: (inviteCode: string, displayName: string, role: Role, petLabel: PetLabel) => Promise<Group>;
    activeMembership: GroupMembershipSummary|null;
    updateGroup: (groupId: string, name: string) => Promise<Group>;
    deleteGroup: (groupId: string) => Promise<void>;
}

const Ctx = createContext<GroupsCtx | null>(null);

export async function loadActiveGroupFromStorage() {
    if (Platform.OS == "web") return localStorage.getItem(ACTIVE_GROUP_KEY);
    return SecureStore.getItemAsync(ACTIVE_GROUP_KEY);
}

export async function saveActiveGroupToStorage(groupId: string) {
    if (Platform.OS === "web") {
        localStorage.setItem(ACTIVE_GROUP_KEY, groupId);
    } else {
        await SecureStore.setItemAsync(ACTIVE_GROUP_KEY, groupId);
    }
}

export async function clearActiveGroupFromStorage() {
  if (Platform.OS === "web") {
    localStorage.removeItem(ACTIVE_GROUP_KEY);
  } else {
    await SecureStore.deleteItemAsync(ACTIVE_GROUP_KEY)
  }
}


export function GroupsProvider({ children }: { children: React.ReactNode }) {
    const { status } = useSession();
    const [memberships, setMemberships] = useState<GroupMembershipSummary[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [activeGroupId, setActiveGroupId] = useState("");

    // ----- activeGroup -----
    const loadActiveGroup = useCallback(async () => {
        let storedActiveGroup = await loadActiveGroupFromStorage();
        const possibleActiveGroups = memberships?.map((m) => m.groupId);

        if (possibleActiveGroups?.find((g) => g == storedActiveGroup)) {
            setActiveGroupId(storedActiveGroup || "");
        } else if (memberships && memberships.length >0){
            saveActiveGroup(memberships[0].groupId); //fallback to first if group never selected
        } else {
            setActiveGroupId("");
        }
    }, [memberships]);

    const saveActiveGroup = (groupId: string) => {
        setActiveGroupId(groupId);
        saveActiveGroupToStorage(groupId);
    }

    useEffect(() => {
        loadActiveGroup();
    }, [memberships, loadActiveGroup])
    // -------------------

    // ----- refetch -----
    const refetch = useCallback(async () => {
        if (status !== "signed_in") return;
        setLoading(true);
        try {
            const token = await loadToken();
            const res = await fetch(`${API_URL}/api/groups`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if(res.status===429) setMemberships(null); //ratelimit edge case to stop breaking error, buut also mnoved to much softer getLimiter on backend
            if (!res.ok) throw new Error("fetch_groups_failed");
            const data = await res.json();
            setMemberships(data.groups);
        } finally {
            setLoading(false);
        }
    }, [status]);

    useEffect(() => {
        if (status === "signed_in") refetch();
        if (status === "signed_out") {
            setMemberships(null);
            setActiveGroupId("");
            clearActiveGroupFromStorage();
        }
    }, [status, refetch]);
    // -----------------------

    const activeMembership = useMemo(
        () => memberships?.find(m => m.groupId === activeGroupId) ?? null,
        [memberships, activeGroupId]
    );

    const createGroup = useCallback(async (name: string, displayName: string, role: Role, petLabel: PetLabel) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ name, currency: "puppypoints", displayName, role, petLabel }),
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "create_group_failed");
        }
        const data = await res.json();
        //setGroups((prev) => (prev ? [...prev, data.group]:[data.group]));
        setMemberships((prev) => prev ? [...prev, {
            membershipId: data.newMembership.membershipId,
            groupId: data.groupRecord.groupId,
            role: data.newMembership.role,
            petLabel: data.newMembership.petLabel,
            groupName: data.groupRecord.name,
            displayName: data.newMembership.name,
            inviteCode: data.groupRecord.inviteCode
        }] : []);
        saveActiveGroup(data.groupRecord.groupId);
        return data.groupRecord;
    }, []);

    const joinGroup = useCallback(async (inviteCode: string, displayName: string, role: Role, petLabel: PetLabel) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups/join`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ inviteCode, displayName, role, petLabel })
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "join_group_failed");
        }
        const data = await res.json();
        setMemberships((prev) => prev ? [...prev, {
            membershipId: data.newMembership.membershipId,
            groupId: data.groupToJoin.groupId,
            role: data.newMembership.role,
            petLabel: data.newMembership.petLabel,
            groupName: data.groupToJoin.name,
            displayName: data.newMembership.name,
            inviteCode: data.groupToJoin.inviteCode
        }] : []);
        saveActiveGroup(data.groupToJoin.groupId);
        return data.groupToJoin;
    }, []);

    const updateGroup = useCallback(async (groupId: string, name: string) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups/${groupId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ name }),
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "update_group_failed");
        }
        const data = await res.json();
        setMemberships((prev) => prev ? prev.map((m) =>m.groupId === groupId ? { ...m, groupName: data.groupRecord.name } : m) : prev);
        return data.groupRecord;
    }, []);

    const deleteGroup = useCallback(async (groupId: string) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups/${groupId}`,{
            method: "DELETE",
            headers:{Authorization: `Bearer ${token}`}
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "delete_group_failed");
        }
        setMemberships((prev) => prev ? prev.filter((r) => r.groupId !== groupId) : prev);
    },[setMemberships]);

    const activeGroup = memberships?.find((m) => m.groupId == activeGroupId) || null;

    return (
        <Ctx.Provider value={{ memberships, loading, refetch, createGroup, activeGroupId, saveActiveGroup, activeGroup, joinGroup, activeMembership, updateGroup, deleteGroup }}>{children}</Ctx.Provider>
    )
}

export function useGroups() {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error("usegroups must be used within groups provider");
    return ctx;
}
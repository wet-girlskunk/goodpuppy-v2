import { createContext, useContext, useState, useCallback, useEffect, useMemo } from "react";
import { useSession } from "./session";
import { Group, GroupMembership, GroupMembershipSummary, Role, PetLabel } from "@goodpuppy/shared";
import { loadToken } from "./session";
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const API_URL = __DEV__? "http://172.27.17.147:3000":"";

const ACTIVE_GROUP_KEY = "gp_selected_dynamic";

type GroupsCtx = {
    memberships: GroupMembershipSummary[] | null;
    loading: boolean;
    refetch: () => Promise<void>;
    createGroup: (name: string, displayName: string, role: Role, petLabel: PetLabel) => Promise<Group>;
    activeGroupId: string;
    saveActiveGroupId: (groupId: string) => void;
    joinGroup: (inviteCode: string, displayName: string, petLabel: PetLabel) => Promise<Group>;
    activeMembership: GroupMembershipSummary | null;
    updateGroup: (groupId: string, name: string) => Promise<Group>;
    deleteGroup: (groupId: string) => Promise<void>;
    getInviteCode: (groupId: string, role: Role) => Promise<string>;
    getGroupMembers: (groupId: string) => Promise<GroupMembership[]>;
    leaveGroup: (groupId:string) => Promise<void>;
    updateDisplayName: (groupId: string, newName:string) => Promise<GroupMembershipSummary>;
    getInviteRole: (code:string) => Promise<Role>;
}

const Ctx = createContext<GroupsCtx | null>(null);

export async function loadActiveGroupFromStorage() {
    if (Platform.OS == "web") return localStorage.getItem(ACTIVE_GROUP_KEY);
    return SecureStore.getItemAsync(ACTIVE_GROUP_KEY);
}

export async function saveActiveGroupIdToStorage(groupId: string) {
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
        } else if (memberships && memberships.length > 0) {
            saveActiveGroupId(memberships[0].groupId); //fallback to first if group never selected
        } else {
            setActiveGroupId("");
        }
    }, [memberships]);

    const saveActiveGroupId = (groupId: string) => {
        setActiveGroupId(groupId);
        saveActiveGroupIdToStorage(groupId);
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
            if (res.status === 429) setMemberships(null); //ratelimit edge case to stop breaking error, buut also mnoved to much softer getLimiter on backend
            if (!res.ok) throw new Error("fetch_groups_failed");
            const data = await res.json();
            setMemberships(data.groups);
        } finally {
            setLoading(false);
        }
    }, [status]);

    const getGroupMembers = useCallback(async (groupId: string) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups/members?group=${groupId}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "get_group_members_failed");
        }
        const data = await res.json();
        return data.members;
    }, [activeGroupId])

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
        saveActiveGroupId(data.groupRecord.groupId);
        return data.groupRecord;
    }, []);

    const joinGroup = useCallback(async (inviteCode: string, displayName: string, petLabel: PetLabel) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups/join`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ inviteCode, displayName, petLabel })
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
        saveActiveGroupId(data.groupToJoin.groupId);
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
        setMemberships((prev) => prev ? prev.map((m) => m.groupId === groupId ? { ...m, groupName: data.groupRecord.name } : m) : prev);
        return data.groupRecord;
    }, []);

    const deleteGroup = useCallback(async (groupId: string) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups/${groupId}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "delete_group_failed");
        }
        setMemberships((prev) => prev ? prev.filter((r) => r.groupId !== groupId) : prev);
    }, [setMemberships]);

    const getInviteCode = useCallback(async (groupId: string, role: Role) => {
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups/${groupId}/invite`, {
            method: "POST",
            headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
            body: JSON.stringify({ role: role })
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "get_invite_failed");
        }
        const data = await res.json();
        console.log(data)
        return data.code;
    }, [])

    const leaveGroup = useCallback(async(groupId:string) =>{
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups/${groupId}/leave`,{
            method: "POST",
            headers: {Authorization:`Bearer ${token}`}
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ?? "leave_group_failed");
        }
        setMemberships((prev)=> prev ? prev.filter((m)=> m.groupId !== groupId):prev);
    },[])

    const updateDisplayName = useCallback(async(groupId: string, newName: string)=>{
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/displayname/${groupId}`,{
            method:"PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization:`Bearer ${token}`,
               
            },
            body: JSON.stringify({displayName: newName})
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ??"update_displayname_failed");
        }
        const data = await res.json();
        setMemberships((prev) => prev ? prev.map((m) => m.membershipId === data.groupMembership.membershipId ? { ...m, displayName: data.groupMembership.name } : m) : prev);
        return data.groupMembership;
    },[])

    const getInviteRole = useCallback(async(code:string)=>{
        const token = await loadToken();
        const res = await fetch(`${API_URL}/api/groups/getInviteRole/${code}`, {
            method: "GET",
            headers: {Authorization: `Bearer ${token}`}
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error ??"validate_invite_failed");
        }
        const data = await res.json();
        return data.inviteRow;
    },[])

    const activeGroup = memberships?.find((m) => m.groupId == activeGroupId) || null;

    return (
        <Ctx.Provider value={{ memberships, loading, refetch, createGroup, activeGroupId, saveActiveGroupId, joinGroup, activeMembership, updateGroup, deleteGroup, getInviteCode, getGroupMembers, leaveGroup, updateDisplayName, getInviteRole }}>{children}</Ctx.Provider>
    )
}

export function useGroups() {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error("usegroups must be used within groups provider");
    return ctx;
}
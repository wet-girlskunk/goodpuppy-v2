// do home vs no group logic here

import {Redirect} from "expo-router";
import {useGroups} from "../../src/groups";
import Loading from "../loading"

export default function AppIndex() {
    const {groups, loading} = useGroups();

    if (loading || groups === null) return <Loading />;
    if (groups.length===0) return <Redirect href="/(app)/no-group"/>;
    return <Redirect href="/(app)/home"/>;
}
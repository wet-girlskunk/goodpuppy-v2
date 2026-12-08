import {db} from "../db/client";
import {eq} from "drizzle-orm";
import {groups, groupMemberships, groupInvites} from "@goodpuppy/shared/src/db/schema";

async function checkUnique(code: string) {
    const [existing] = await db
        .select()
        .from(groupInvites)
        .where(eq(groupInvites.code, code))
        .limit(1);
    return !existing;
}

function generateString() {
    var text = "";
    var possible = "abcdefghijklmnopqrstuvwxyz0123456789";
    for (var i = 0; i < 8; i++) text += possible.charAt(Math.floor(Math.random() * possible.length));

    return text;
}

export async function generateInvite() {
    for (let attempt = 0; attempt < 15; attempt++) {
        const code = generateString();
        if (await checkUnique(code)) return code;
    }
    throw new Error ("Unable to generate new invite code"); // copout, but >78b possibilities so if we genuinely fail after 10 attempts theres another problem
}
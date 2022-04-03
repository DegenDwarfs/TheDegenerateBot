import { client } from "./client";
import { dmLogUserID } from "./dotenv";

export async function log(message: string) {
    if (dmLogUserID !== undefined) {
        const user = await client.users.fetch(dmLogUserID);
        if (user) {
            try {
                console.log(message);
                user.send(message);
            } catch {
                console.log(`Unable to send message to user. \nMessage was ${message}`);
            }
        } else {
            console.log("Unable to find user to send the error message to.");
        }
    } else {
        console.log("Undefined dmLogUserID, environment variable not set.");
    }
}
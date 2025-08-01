import { log, LogType } from "../utils/logger";

export const name = 'ready';
export const once = true;

export function execute(client: any) {
    log(`Logged in as ${client.user.tag}`, LogType.INFO);
}
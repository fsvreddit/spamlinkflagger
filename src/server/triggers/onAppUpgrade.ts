import { TriggerResponse } from "@devvit/web/shared";
import { Context } from "hono";
import { handleAppInstallOrUpgrade } from "../core";

export const onAppUpgrade = async (c: Context) => {
    await handleAppInstallOrUpgrade();

    return c.json<TriggerResponse>({ message: "App upgrade handled" }, 200);
};

import { TriggerResponse } from "@devvit/web/shared";
import { Context } from "hono";
import { handleAppInstallOrUpgrade } from "../core";

export const onAppInstall = async (c: Context) => {
    await handleAppInstallOrUpgrade();

    return c.json<TriggerResponse>({ message: "App install handled" }, 200);
};

import { OnModActionRequest, TriggerResponse } from "@devvit/web/shared";
import { Context } from "hono";
import { handleModAction } from "../core";

export const onModAction = async (c: Context): Promise<Response> => {
    const event = await c.req.json<OnModActionRequest>();

    await handleModAction(event);

    return c.json<TriggerResponse>({ message: "Mod action handled" }, 200);
};

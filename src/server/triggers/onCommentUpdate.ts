import { OnCommentUpdateRequest, TriggerResponse } from "@devvit/web/shared";
import { Context } from "hono";
import { handleCommentUpdate } from "../core";

export const onCommentUpdate = async (c: Context): Promise<Response> => {
    const event = await c.req.json<OnCommentUpdateRequest>();

    await handleCommentUpdate(event);

    return c.json<TriggerResponse>({ message: "Comment update handled" }, 200);
};

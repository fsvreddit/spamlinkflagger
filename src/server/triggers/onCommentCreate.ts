import { OnCommentCreateRequest, TriggerResponse } from "@devvit/web/shared";
import { Context } from "hono";
import { handleCommentCreate } from "../core";

export const onCommentCreate = async (c: Context): Promise<Response> => {
    const event = await c.req.json<OnCommentCreateRequest>();

    await handleCommentCreate(event);

    return c.json<TriggerResponse>({ message: "Comment create handled" }, 200);
};

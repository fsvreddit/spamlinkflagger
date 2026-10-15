import { OnAutomoderatorFilterCommentRequest, TriggerResponse } from "@devvit/web/shared";
import { Context } from "hono";
import { handleAutomodFilterComment } from "../core";

export const onAutomodFilterComment = async (c: Context): Promise<Response> => {
    const event = await c.req.json<OnAutomoderatorFilterCommentRequest>();

    await handleAutomodFilterComment(event);

    return c.json<TriggerResponse>({ message: "Automod filter comment handled" }, 200);
};

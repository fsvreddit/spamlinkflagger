import { TaskRequest, TaskResponse } from "@devvit/web/server";
import { Context } from "hono";
import { reportComment } from "../core";

export type ReportCommentJobData = {
    commentId: string;
    reportText: string;
    jobGuid: string;
};

export const handleReportCommentJob = async (c: Context): Promise<Response> => {
    const request = await c.req.json<TaskRequest<ReportCommentJobData>>();

    await reportComment(request);

    return c.json<TaskResponse>({ message: "Comment reported" }, 200);
};

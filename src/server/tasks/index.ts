import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { SchedulerJob } from "../core";
import { handleReportCommentJob } from "./handleReportComment.js";

export type { ReportCommentJobData } from "./handleReportComment.js";

export const taskRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.ReportComment,
        path: "/internal/tasks/handle-report-comment",
        handler: handleReportCommentJob,
    },
];

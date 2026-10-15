import { Hono } from "hono";
import { createServer, getServerPort } from "@devvit/web/server";
import { getRequestListener } from "@hono/node-server";
import { onAutomodFilterComment, onCommentCreate, onCommentUpdate, onModAction } from "./triggers";
import { handleValidateNumberGreaterThanOne, handleValidateNumberGreaterThanZero } from "./validators";
import { handleReportCommentJob } from "./tasks";

const application = new Hono();

// Triggers
application.post("/internal/triggers/mod-action", onModAction);
application.post("/internal/triggers/comment-create", onCommentCreate);
application.post("/internal/triggers/comment-update", onCommentUpdate);
application.post("/internal/triggers/automoderator-filter-comment", onAutomodFilterComment);

// Settings validators
application.post("/internal/validators/number-gt-zero", handleValidateNumberGreaterThanZero);
application.post("/internal/validators/number-gt-one", handleValidateNumberGreaterThanOne);

// Scheduler jobs
application.post("/internal/tasks/handle-report-comment", handleReportCommentJob);

const server = createServer(getRequestListener(application.fetch));
server.on("error", (err) => {
    console.error(`server error; ${err.stack}`);
});

const port = getServerPort();
server.listen(port);

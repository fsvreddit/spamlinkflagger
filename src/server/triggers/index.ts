import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { onModAction } from "./onModAction";
import { onCommentCreate } from "./onCommentCreate";
import { onCommentUpdate } from "./onCommentUpdate";
import { onAutomodFilterComment } from "./onAutomodFilterComment";

export const triggerRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onModAction",
        path: "/internal/triggers/mod-action",
        handler: onModAction,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onCommentCreate",
        path: "/internal/triggers/comment-create",
        handler: onCommentCreate,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onCommentUpdate",
        path: "/internal/triggers/comment-update",
        handler: onCommentUpdate,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onAutomoderatorFilterComment",
        path: "/internal/triggers/automoderator-filter-comment",
        handler: onAutomodFilterComment,
    },
];

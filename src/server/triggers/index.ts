import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { onModAction } from "./onModAction.js";
import { onCommentCreate } from "./onCommentCreate.js";
import { onCommentUpdate } from "./onCommentUpdate.js";
import { onAutomodFilterComment } from "./onAutomodFilterComment.js";
import { onAppInstall } from "./onAppInstall.js";
import { onAppUpgrade } from "./onAppUpgrade.js";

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
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onAppInstall",
        path: "/internal/triggers/app-install",
        handler: onAppInstall,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onAppUpgrade",
        path: "/internal/triggers/app-upgrade",
        handler: onAppUpgrade,
    },
];

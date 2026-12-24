import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { handleValidateNumberGreaterThanZero } from "./validateNumberGreaterThan.js";

export const validatorRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/number-gt-zero",
        handler: handleValidateNumberGreaterThanZero,
    },
];

import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { handleValidateNumberGreaterThanZero, handleValidateNumberGreaterThanOne } from "./validateNumberGreaterThan.js";

export const validatorRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/number-gt-zero",
        handler: handleValidateNumberGreaterThanZero,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/number-gt-one",
        handler: handleValidateNumberGreaterThanOne,
    },
];

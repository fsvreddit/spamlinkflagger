import { SettingsValidationRequest, SettingsValidationResponse } from "@devvit/web/shared";
import type { Context } from "hono";

export const handleValidateNumberGreaterThanZero = async (c: Context): Promise<Response> => {
    const validationRequest = await c.req.json<SettingsValidationRequest<number>>();

    return c.json<SettingsValidationResponse>(validateNumberGreaterThan(validationRequest.value, 0), 200);
};

export const handleValidateNumberGreaterThanOne = async (c: Context): Promise<Response> => {
    const validationRequest = await c.req.json<SettingsValidationRequest<number>>();

    return c.json<SettingsValidationResponse>(validateNumberGreaterThan(validationRequest.value, 1), 200);
};

function validateNumberGreaterThan (input: number | undefined, minimum: number): SettingsValidationResponse {
    if (input === undefined) {
        return {
            success: false,
            error: `Value is required.`,
        };
    }
    if (input <= minimum) {
        return {
            success: false,
            error: `Value must be greater than ${minimum}.`,
        };
    }
    return {
        success: true,
    };
}

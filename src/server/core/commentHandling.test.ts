import { vi } from "vitest";

vi.hoisted(() => {
    // @ts-expect-error config stub for tests
    globalThis.devvit = { config: {} };
});

vi.mock("@devvit/web/server", () => ({
    context: {
        subredditId: "t5_test",
        subredditName: "BotBouncer",
    },
    redis: {},
}));

vi.mock("@fsvreddit/fsv-devvit-web-helpers", () => ({
    getExtendedDevvit: vi.fn(),
    hasTriggerBeenHandled: vi.fn(),
}));

import { commentContainsALink, getAllDomainsFromComment, hasBadLinks } from "./commentHandling.js";
import { AppSetting } from "./appSettings.js";

test("commentContainsALink detects links", () => {
    const input = [
        { body: "Check this out: https://example.com", result: true },
        { body: "You can find it at www.badsite.com/something", result: true },
        { body: "No links here!", result: false },
    ];

    const actual = input.map(item => ({ body: item.body, result: commentContainsALink(item.body) }));

    expect(actual).toEqual(input);
});

test("getAllDomainsFromComment extracts all links", () => {
    const input = "Check this out: https://example.com and also visit www.badsite.com/something and https://redact.dev";
    const expected = ["badsite.com", "example.com", "redact.dev"];
    const actual = getAllDomainsFromComment(input).sort((a, b) => a.localeCompare(b));
    expect(actual).toEqual(expected);
});

test("hasBadLinks detects bad links", () => {
    const appSettings = {
        [AppSetting.PermittedDomains]: "example.com, redact.dev",
    };

    const input = [
        { body: "Check this out: https://example.com", result: false },
        { body: "You can find it at www.badsite.com/something", result: true },
        { body: "No links here!", result: false },
    ];

    const actual = input.map(item => ({ body: item.body, result: hasBadLinks(item.body, appSettings) }));

    expect(actual).toEqual(input);
});

test("hasBadLinks ignores permitted domains", () => {
    const appSettings = {
        [AppSetting.PermittedDomains]: "redact.dev",
    };

    const input = [
        { body: "Check this out: https://example.com", result: true },
        { body: "You can find it at www.badsite.com/something", result: true },
        { body: "This comment has been edited using [Redact](https://redact.dev)!", result: false },
    ];

    const actual = input.map(item => ({ body: item.body, result: hasBadLinks(item.body, appSettings) }));

    expect(actual).toEqual(input);
});

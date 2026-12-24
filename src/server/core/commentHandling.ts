import { context, reddit, scheduler, settings, SettingsValues, TaskRequest } from "@devvit/web/server";
import { OnCommentCreateRequest, OnCommentUpdateRequest, T1 } from "@devvit/web/shared";
import { addSeconds, subDays, subMinutes } from "date-fns";
import { AppSetting, SchedulerJob } from ".";
import pluralize from "pluralize";
import { hasEventBeenHandled } from "@fsvreddit/fsv-devvit-web-helpers";
import { getAutomodStatusForComment } from "./automodTracker.js";
import { ReportCommentJobData } from "../tasks";

const urlRegexSources = [
    "https?:\\/\\/[^\\s<>\"'()\\[\\]{}]+[^\\s<>\"'()\\[\\]{}.,!?;:]",
    "www(?:\\.[A-Za-z0-9_-]+)+\\/[^\\s<>\"'()\\[\\]{}]+[^\\s<>\"'()\\[\\]{}.,!?;:]",
];

export function commentContainsALink (comment: string) {
    const urlRegexes = urlRegexSources.map(source => new RegExp(source));

    return urlRegexes.some(regex => regex.test(comment));
}

function domainFromUrl (url: string): string | undefined {
    if (!url || url.startsWith("/")) {
        // Reddit internal link or crosspost
        return;
    }

    if (!URL.canParse(url)) {
        return;
    }

    const hostname = new URL(url).hostname;
    const trimmedHostname = hostname.startsWith("www.") ? hostname.substring(4) : hostname;

    return trimmedHostname;
}

export function getAllDomainsFromComment (comment: string) {
    const urlRegexes = urlRegexSources.map(source => new RegExp(source, "g"));

    const links: string[] = [];
    for (const regex of urlRegexes) {
        const matches = comment.match(regex);
        if (matches) {
            links.push(...matches);
        }
    }

    return links.map((link) => {
        if (link.startsWith("http")) {
            return domainFromUrl(link);
        }
        return domainFromUrl(`http://${link}`);
    }).filter((domain): domain is string => !!domain);
}

async function userIsModerator (username: string) {
    const subredditName = context.subredditName;

    if (username === "AutoModerator" || username === `${subredditName}-ModTeam`) {
        return true;
    }

    const moderators = await reddit.getModerators({
        subredditName,
        username,
    }).all();

    return moderators.length > 0;
}

export function hasBadLinks (comment: string, appSettings: SettingsValues) {
    const allDomains = getAllDomainsFromComment(comment);
    const permittedDomains = (appSettings[AppSetting.PermittedDomains] as string | undefined ?? "")
        .split(",")
        .map(domain => domain.trim().toLowerCase())
        .filter(domain => domain.length > 0);

    return allDomains.some(domain => !permittedDomains.includes(domain));
}

function isUserIgnored (username: string, appSettings: SettingsValues) {
    const ignoredUsers = (appSettings[AppSetting.IgnoredUsers] as string | undefined ?? "")
        .split(",")
        .map(user => user.trim().toLowerCase())
        .filter(user => user.length > 0);

    return ignoredUsers.includes(username.toLowerCase());
}

export async function handleCommentCreate (event: OnCommentCreateRequest) {
    if (!event.comment || !event.post) {
        console.error("Event is missing expected comment or post property");
        return;
    }

    const postCreationDate = new Date(event.post.createdAt);
    // Min allowed setting is 1 day so early exit if post date is under one day, which will be most comments.
    if (postCreationDate > subDays(new Date(), 1)) {
        // Post is not old enough to flag
        return;
    }

    const appSettings = await settings.getAll();
    if (!appSettings[AppSetting.FlagCommentsWithLinksOnOldPosts] && !appSettings[AppSetting.FlagAnyCommentsOnOldPosts]) {
        return;
    }

    const containsABadLink = commentContainsALink(event.comment.body) && hasBadLinks(event.comment.body, appSettings);
    if (!appSettings[AppSetting.FlagAnyCommentsOnOldPosts] && !containsABadLink) {
        return;
    }

    if (isUserIgnored(event.comment.author, appSettings)) {
        return;
    }

    const oldPostTimeframe = appSettings[AppSetting.FlagCommentsOnOldPostsTimeframe] as number | undefined ?? 30;

    if (postCreationDate > subDays(new Date(), oldPostTimeframe)) {
        // Post is not old enough to flag
        return;
    }

    if (await hasEventBeenHandled(`commentCreate:${event.comment.id}`)) {
        return;
    }

    const reason = containsABadLink
        ? `Comment with a link on a post over ${oldPostTimeframe} ${pluralize("day", oldPostTimeframe)} old`
        : `Comment on a post over ${oldPostTimeframe} ${pluralize("day", oldPostTimeframe)} old`;

    // Schedule a job on a short delay to report the comment. This is to allow any associated AutoMod actions to process.
    await scheduler.runJob<ReportCommentJobData>({
        name: SchedulerJob.ReportComment,
        data: {
            commentId: event.comment.id,
            reportText: reason,
            jobGuid: crypto.randomUUID(),
        },
        runAt: addSeconds(new Date(), 10),
    });
}

export async function handleCommentUpdate (event: OnCommentUpdateRequest) {
    const { id, body, author } = event.comment ?? {};

    if (!id || body === undefined || !author) {
        console.error("Event is missing expected comment ID, body, or author property");
        return;
    }

    if (!commentContainsALink(body)) {
        return;
    }

    if (commentContainsALink(event.previousBody)) {
        // Comment previously contained a URL, so likely not malicious.
        return;
    }

    const appSettings = await settings.getAll();
    if (!appSettings[AppSetting.FlagCommentEdits]) {
        return;
    }

    if (!hasBadLinks(body, appSettings)) {
        // Comment does not contain any bad links according to the current app settings.
        return;
    }

    if (isUserIgnored(author, appSettings)) {
        return;
    }

    if (await hasEventBeenHandled(`commentEdit:${id}`, { expiration: addSeconds(new Date(), 30) })) {
        return;
    }

    // Comment has been edited to include a URL when none was present previously. Report the comment.
    const comment = await reddit.getCommentById(id as T1);

    console.log(`Checking comment ${id} edited by ${comment.authorName}`);

    const ignoreEditsWithinTimeframe = appSettings[AppSetting.IgnoreEditsWithinTimeframe] as number | undefined ?? 5;
    if (comment.createdAt > subMinutes(new Date(), ignoreEditsWithinTimeframe)) {
        return;
    }

    await scheduler.runJob<ReportCommentJobData>({
        name: SchedulerJob.ReportComment,
        data: {
            commentId: id,
            reportText: `Comment edited to include a link`,
            jobGuid: crypto.randomUUID(),
        },
        runAt: addSeconds(new Date(), 10),
    });
}

export async function reportComment (event: TaskRequest<ReportCommentJobData>) {
    if (await hasEventBeenHandled(`reportComment:${event.data.jobGuid}`)) {
        console.warn(`Job ${event.data.jobGuid} has already been handled. Skipping reportComment.`);
        return;
    }

    if (await getAutomodStatusForComment(event.data.commentId) === "removed") {
        console.log(`Comment ${event.data.commentId} has already been removed by AutoMod. Skipping reportComment.`);
        return;
    }

    const comment = await reddit.getCommentById(event.data.commentId as T1);

    if (comment.spam || comment.removed) {
        console.log(`Comment ${event.data.commentId} has already been removed or marked as spam. Skipping reportComment.`);
        return;
    }

    if (await userIsModerator(comment.authorName)) {
        console.log(`Not reporting comment ${event.data.commentId} because author ${comment.authorName} is a moderator`);
        return;
    }

    await reddit.report(comment, { reason: event.data.reportText });
    console.log(`Reported comment ${comment.id} for containing a link on an old post`);

    const shouldLock = await settings.get<boolean>(AppSetting.LockCommentsWhenFlagging);
    if (shouldLock) {
        await comment.lock();
        console.log(`Locked comment ${comment.id} as per app settings`);
    }
}

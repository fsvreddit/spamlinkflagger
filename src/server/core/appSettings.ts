export enum AppSetting {
    FlagCommentsWithLinksOnOldPosts = "flagCommentsOnOldPosts", // This string shouldn't change as it will break existing config
    FlagAnyCommentsOnOldPosts = "flagAnyCommentsOnOldPosts",
    FlagCommentsOnOldPostsTimeframe = "flagCommentsOnOldPostsTimeframe",
    FlagCommentEdits = "flagCommentEdits",
    LockCommentsWhenFlagging = "lockCommentsWhenFlagging",
    IgnoreEditsWithinTimeframe = "ignoreEditsWithinTimeframe",
    PermittedDomains = "permittedDomains",
    IgnoredUsers = "ignoredUsers",
    UpgradeNotifier = "upgradeNotifier",
}

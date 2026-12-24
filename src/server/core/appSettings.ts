export enum AppSetting {
    FlagCommentsWithLinksOnOldPosts = "flagCommentsOnOldPosts", // This string shouldn't change as it will break existing config
    FlagAnyCommentsOnOldPosts = "flagAnyCommentsOnOldPosts",
    FlagCommentsOnOldPostsTimeframe = "flagCommentsOnOldPostsTimeframe",
    FlagCommentEdits = "flagCommentEdits",
    IgnoreEditsWithinTimeframe = "ignoreEditsWithinTimeframe",
    PermittedDomains = "permittedDomains",
    UpgradeNotifier = "upgradeNotifier",
}

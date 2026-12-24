This Dev Platform app flags comments via reports when:

* A user makes a comments with a link on an old post
* A user edits a comment that didn't originally include a link to include one.
* A user makes any comment on an older post (turned off by default)

By default, an "old post" is one that is 30 days or older, but this setting can be configured as you wish. You can also configure a "grace period" (default 5 minutes) where a user editing a comment to include a link will not result in it being flagged.

This app is open source. [You can find the source code on GitHub here](https://github.com/fsvreddit/spamlinkflagger).

## Change History

### v1.2.2

* Fixed an issue that prevented the value of "Ignore edits made within this many minutes of the comment being created" from being set to 1
* Add upgrade notifier feature

### v1.2.1

* Add ability to configure domains to ignore (e.g. to avoid redact.dev edits from flooding the modqueue)

### v1.1.1

* Fixed report reason when a comment is made on an older post without a link

### v1.1

* No longer reports comments that have been removed by AutoModerator
* Add option to flag *any* comment made on an older post (turned off by default)

### v1.0.6

* Fixed bug introduced in v1.0.3 that reports edited comments even if they do not contain a link (oops)
* App can now check edits to comments of any age, not just under 28 days old

### v1.0.3

* Mitigate against duplicate actions if the Developer Platform is having issues

### v1.0.2

* Exclude moderators from all checks

### v1.0.1

* Improve app efficiency, reducing resource usage on Dev Platform
* Update Devvit and dependencies to latest versions

### v1.0.0

* Initial public release

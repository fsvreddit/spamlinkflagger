This Dev Platform app flags comments via reports when:

* A user makes a comments with a link on an old post
* A user edits a comment that didn't originally include a link to include one.
* A user makes any comment on an older post (turned off by default)

By default, an "old post" is one that is 30 days or older, but this setting can be configured as you wish. You can also configure a "grace period" (default 5 minutes) where a user editing a comment to include a link will not result in it being flagged.

This app is open source. [You can find the source code on GitHub here](https://github.com/fsvreddit/spamlinkflagger).

## Change History

### v1.2.2

* Fixed an issue that prevented the value of "Ignore edits made within this many minutes of the comment being created" from being set to 1
* Added an option to lock comments when flagging (turned off by default)
* Added the ability to ignore specified users
* Add upgrade notifier feature

For older changes, please see the [changelog](https://github.com/fsvreddit/spamlinkflagger/blob/main/changelog.md)

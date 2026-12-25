# ziad-apps

App builds and the update manifest for Ziad's Android apps.

## Apps

| App | Package | Latest version | APK |
| --- | --- | --- | --- |
| English Learning App | `com.ziad.englishapp` | 3.2 (versionCode 5) | [apk/english-app-v3.2.apk](apk/english-app-v3.2.apk) |
| QuickNotes | `com.ziad.quicknotes` | 2.3 (versionCode 6) | [apk/quicknotes-2.3.apk](apk/quicknotes-2.3.apk) |

## Update manifest

`version.json` lists the newest build of each app: version, versionCode, sha256 and the APK download URL.
Raw URL:

```
https://raw.githubusercontent.com/ziadmahmoud969/ziad-apps/main/version.json
```

The apps read that file and tell the user when a newer versionCode is available.

## Publishing a new build

1. Commit the new APK under `apk/`.
2. Create a release with the APK attached.
3. Update `version.json` (version, version_code, sha256, apk_url, released_at).

Builds are signed with the same key as the previous versions, so they install over the old app and keep saved data.

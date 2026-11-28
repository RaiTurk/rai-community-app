# Rai Community

Rai Community is a desktop app for people who want to help Holochain grow. Members join one shared community, follow announcements and keep the network alive by leaving the app open. The home screen shows how long the community has stayed online without a break and how many devices are holding it right now.

It runs on [Holochain](https://www.holochain.org/) 0.7.1. There is no central server that holds the data: members' devices keep copies of the community records and check each other's work.

This is an independent community project. It is not an official Holochain release and is not affiliated with the Holochain Foundation.

## Download

Get the latest build from [Releases](https://github.com/RaiTurk/rai-community-app/releases/latest).

| Computer | File |
|---|---|
| Windows 10 or 11 (x64) | `org.raicommunity.next-0.6.0-setup.exe` |
| Mac with Apple Silicon (M1 or later) | `Rai-Community-0.6.0-macOS-arm64.zip` |
| Mac with an Intel processor | `Rai-Community-0.6.0-macOS-x64.zip` |

SHA-256 checksums are listed in the release notes.

## Install

**Windows:** run the installer. It is not code-signed, so SmartScreen may show a warning. If you trust the download, choose *More info* → *Run anyway*. The app uses the Microsoft Edge WebView2 Runtime, which is already part of current Windows 10 and 11.

**macOS 12 or newer:** unzip the file and drag *Rai Community.app* to Applications. The app has no Apple Developer ID signature and is not notarized, so macOS will block the first launch. If you trust the download, try to open it once, then go to *System Settings* → *Privacy & Security* and click *Open Anyway*. Managed Macs may not allow this. Apple explains the steps [here](https://support.apple.com/en-us/102445).

## Good to know

These are test builds.

- Version 0.6.0 starts a new network. Memberships and profiles from 0.5 and earlier do not carry over; you join with a new identity.
- To join, at least one device that already holds the community has to be online.
- Write down your recovery code and keep it somewhere other than the computer. Nobody else can restore your membership.
- The Mac builds have not been tested on a real Mac yet. If you try one, please tell us how it went in [Issues](https://github.com/RaiTurk/rai-community-app/issues).

## Contact

Questions and bug reports: [Issues](https://github.com/RaiTurk/rai-community-app/issues) or [@RaiTurk_](https://x.com/RaiTurk_) on X.

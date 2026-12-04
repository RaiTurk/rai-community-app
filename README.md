# Rai Community

Rai Community is a desktop app for people who want to help Holochain grow. Members join one shared community, follow announcements and keep the network alive by leaving the app open. The home screen shows how long the community has stayed online without a break and how many devices are holding it right now.

It runs on [Holochain](https://www.holochain.org/) 0.7.1. There is no central server that holds the data: members' devices keep copies of the community records and check each other's work.

This is an independent community project. It is not an official Holochain release and is not affiliated with the Holochain Foundation.

## Download

Choose the 0.6.5 community test build for [Windows](https://github.com/RaiTurk/rai-community-app/releases/tag/v0.6.5), [macOS](https://github.com/RaiTurk/rai-community-app/releases/tag/v0.6.5-macos), or [Linux](https://github.com/RaiTurk/rai-community-app/releases/tag/v0.6.5-linux).

| Computer | File |
|---|---|
| Windows 10 or 11 (x64) | `org.raicommunity.next-0.6.5-setup.exe` |
| Mac with Apple Silicon (M1 or later) | `Rai-Community-0.6.5-macOS-arm64.zip` |
| Mac with an Intel processor | `Rai-Community-0.6.5-macOS-x64.zip` |
| Linux, 64-bit Intel or AMD (Debian, Ubuntu, Kali) | `rai-community_0.6.5_amd64.deb` |
| Linux, 64-bit ARM (Debian, Ubuntu) | `rai-community_0.6.5_arm64.deb` |

Each release includes SHA-256 checksums. The macOS release also offers a DMG for each architecture.

## Install

**Windows:** run the installer. It is not code-signed, so SmartScreen may show a warning. If you trust the download, choose *More info* → *Run anyway*. The app uses the Microsoft Edge WebView2 Runtime, which is already part of current Windows 10 and 11.

**macOS 12 or newer:** open the DMG or extract the ZIP, then drag *Rai Community.app* to Applications. The app has no Apple Developer ID signature and is not notarized, so macOS may block the first launch. If you trust the download, try to open it once, then go to *System Settings* → *Privacy & Security* and click *Open Anyway*. Managed Macs may not allow this. Apple explains the steps [here](https://support.apple.com/en-us/102445).

**Linux (Debian, Ubuntu, Kali):** download the `.deb` file for your computer and its `.sha256` file from the [Linux release](https://github.com/RaiTurk/rai-community-app/releases/tag/v0.6.5-linux). In the folder where you saved them, run:

```
sha256sum -c rai-community_0.6.5_amd64.deb.sha256
sudo apt install ./rai-community_0.6.5_amd64.deb
```

On an ARM computer use `arm64` instead of `amd64` in both file names. Then open *Rai Community* from the application menu. The package is not signed by a distribution repository.

## Good to know

These are test builds.

- Version 0.6 starts a new network. Memberships and profiles from 0.5 and earlier do not carry over; you join with a new identity. Installing 0.6.5 over an earlier 0.6.x release keeps your membership, profile and history.
- To join, at least one device that already holds the community has to be online.
- Write down your recovery code and keep it somewhere other than the computer. Nobody else can restore your membership.
- The Linux packages were built and checked on GitHub's Ubuntu 24.04 machines. The 0.6.2 amd64 package ran on Kali Linux 2025.4 and joined the same network as the other computers; 0.6.5 has not been tried there yet. The arm64 package has not been tried on real hardware yet.
- Both Mac architectures passed package and runtime tests on GitHub’s macOS runners. A first install on an independent Mac is still pending. If you try one, please tell us how it went in [Issues](https://github.com/RaiTurk/rai-community-app/issues).

## Contact

Questions and bug reports: [Issues](https://github.com/RaiTurk/rai-community-app/issues) or [@RaiTurk_](https://x.com/RaiTurk_) on X.

# Rai Community

Rai Community is a desktop app for people who want to help Holochain grow. Members join one shared community, follow announcements and keep the network alive by leaving the app open. The home screen shows how long the community has stayed online without a break and how many devices are holding it right now.

It runs on [Holochain](https://www.holochain.org/) 0.7.3 (the Mac build is still on 0.7.2). There is no central server that holds the data: members' devices keep copies of the community records and check each other's work.

This is an independent community project. It is not an official Holochain release and is not affiliated with the Holochain Foundation.

## Download

Choose the community test build for your computer: [Windows 0.6.10](https://github.com/RaiTurk/rai-community-app/releases/tag/v0.6.10), [Linux 0.6.10](https://github.com/RaiTurk/rai-community-app/releases/tag/v0.6.10-linux) or [macOS 0.6.9](https://github.com/RaiTurk/rai-community-app/releases/tag/v0.6.9-macos). The macOS build of 0.6.10 is not out yet. All of them use the same network.

| Computer | File |
|---|---|
| Windows 10 or 11 (x64) | `org.raicommunity.next-0.6.10-setup.exe` |
| Mac with Apple Silicon (M1 or later) | `Rai-Community-0.6.9-macOS-arm64.zip` |
| Mac with an Intel processor | `Rai-Community-0.6.9-macOS-x64.zip` |
| Linux, 64-bit Intel or AMD (Debian, Ubuntu, Kali) | `rai-community_0.6.10_amd64.deb` |
| Linux, 64-bit ARM (Debian, Ubuntu) | `rai-community_0.6.10_arm64.deb` |

Each release includes SHA-256 checksums. The macOS release also offers a DMG for each architecture. 0.6.10 adds a cat that everybody shares (don't wake it), redraws every screen and moves to Holochain 0.7.3, which makes joining a large community more reliable.

## Install

**Windows:** run the installer. It is not code-signed, so SmartScreen may show a warning. If you trust the download, choose *More info* → *Run anyway*. The app uses the Microsoft Edge WebView2 Runtime, which is already part of current Windows 10 and 11.

**macOS 12 or newer:** open the DMG or extract the ZIP, then drag *Rai Community.app* to Applications. The app has no Apple Developer ID signature and is not notarized, so macOS may block the first launch. If you trust the download, try to open it once, then go to *System Settings* → *Privacy & Security* and click *Open Anyway*. Managed Macs may not allow this. Apple explains the steps [here](https://support.apple.com/en-us/102445).

**Linux (Debian, Ubuntu, Kali):** download the `.deb` file for your computer and its `.sha256` file from the [Linux release](https://github.com/RaiTurk/rai-community-app/releases/tag/v0.6.10-linux). In the folder where you saved them, run:

```
sha256sum -c rai-community_0.6.10_amd64.deb.sha256
sudo apt install ./rai-community_0.6.10_amd64.deb
```

On an ARM computer use `arm64` instead of `amd64` in both file names. Then open *Rai Community* from the application menu. The package is not signed by a distribution repository.

## Good to know

These are test builds.

- Version 0.6 starts a new network. Memberships and profiles from 0.5 and earlier do not carry over; you join with a new identity. Installing a newer 0.6.x release over an earlier one keeps your membership, profile and history.
- Updating from 0.6.8 or earlier is one-way: once 0.6.9 or 0.6.10 has opened your profile, 0.6.8 and earlier cannot open it. Devices on different 0.6.x versions still work together on the same network.
- Closing the window keeps the app running in the notification area (menu bar on a Mac). Use its icon to open it or quit. In Settings you can let it start when you sign in and remember the password on this device; both are off by default. A running app keeps holding the community while its window is closed.
- To join, at least one device that already holds the community has to be online.
- Write down your recovery code and keep it somewhere other than the computer. Nobody else can restore your membership.
- The Linux packages were built and checked on GitHub's Ubuntu 24.04 machines. The 0.6.2 amd64 package ran on Kali Linux 2025.4 and joined the same network as the other computers. The arm64 package has not been tried on real hardware yet.
- Both Mac architectures passed package and runtime tests on GitHub’s macOS runners. A first install on an independent Mac is still pending. If you try one, please tell us how it went in [Issues](https://github.com/RaiTurk/rai-community-app/issues).

## Volunteer node

For an always-on machine without the desktop app (a home server, a Raspberry Pi with a 64-bit OS), the [Linux 0.6.9 release](https://github.com/RaiTurk/rai-community-app/releases/tag/v0.6.9-linux) has headless node kits for x64 and arm64. They need Node.js 24 or later; the guide and a systemd example are inside each kit. A node joins as its own member, separate from your desktop app. The kits were checked on Ubuntu 24.04 in GitHub Actions and have not run on a real home server yet.

## Antivirus warnings

Some antivirus programs flag `lair-keystore.exe` and delete it. Kaspersky reports it as `PSW.Win32.Disco.gen`. This is a false alarm: lair-keystore is Holochain's key store, the program that keeps this device's keys, so it looks like a password-handling program to a heuristic scan.

If Rai Community says `lair-keystore.exe is missing or blocked`:

1. Download Rai Community only from this repository's Releases page.
2. Check the file: `lair-keystore.exe` in the Rai Community folder should have, in version 0.6.10, the SHA-256 `1d46631b30cd549d5648d9ac1781c8a1e48f2c93abed83134dfd743ff5551a61` (PowerShell: `Get-FileHash "$env:LOCALAPPDATA\Programs\Rai Community WebView2\app\lair-keystore.exe"`).
3. Restore the file from your antivirus quarantine, or reinstall Rai Community.
4. Add the Rai Community folder as an exception before you open the app again. In Kaspersky: Settings → Security settings → Exclusions and actions on object detection → Exclusions → Add, and choose the folder. You can also add `lair-keystore.exe` to Trusted applications with "Do not scan files before opening" and "Do not monitor application activity".
5. You can report the false alarm to Kaspersky at https://opentip.kaspersky.com/ (upload the file and choose "False positive").

## Contact

Questions and bug reports: [Issues](https://github.com/RaiTurk/rai-community-app/issues) or [@RaiTurk_](https://x.com/RaiTurk_) on X.

# Dayforge

Dayforge is an offline-first personal planner. Use it in a browser or run it as a desktop app on Windows, macOS, or Linux.

## Features

- Dashboard, Planning, Journal, History, and Settings
- Task, habit, routine, goal, and study-session planning
- Daily, weekly, monthly, and yearly progress charts
- Time-ordered day reports, searchable history, and export to Excel-compatible files or PDF
- Separate Journal and Memories with photo previews and photo-inclusive exports
- Local planner data with backup export and restore
- Optional desktop reminder notifications while the app is running
- First-use profile setup and an optional, skippable quick guide
- Monochrome interface with category and status colors

## Download

Desktop builds are produced by the GitHub Actions workflow. To download one, open the repository's **Actions** tab, select **Build Dayforge desktop apps**, open a successful run, and download the artifact for your operating system.

The workflow also runs when a version tag beginning with `v` is pushed. For example:

```sh
git tag v1.0.0
git push origin v1.0.0
```

These are unsigned builds unless a publisher configures code signing. Windows Smart App Control may block an unsigned app; do not disable Windows security to run it. Windows signing requires a trusted Authenticode certificate. macOS distribution outside your own machine may require Apple Developer signing and notarization.

## Run in a browser

Keep `Dayforge Logo.png` beside `dayforge_plus_offline_planner-v3.html`, then open the HTML file in a modern browser. Browser data is stored locally. In **Settings**, you can connect a JSON file for automatic saving in browsers that support it, or export and restore a backup.

## Run the desktop app from source

Install Node.js LTS, then run these commands in the project directory:

```sh
npm ci
npm start
```

The Electron window loads the existing HTML app locally. It uses a sandboxed, context-isolated renderer and saves planner data automatically in the operating system's application-data folder.

## Build desktop packages

Run the build on the corresponding operating system:

```sh
npm run dist:win
npm run dist:mac
npm run dist:linux
```

This creates a Windows NSIS installer (`.exe`), a macOS disk image (`.dmg`), or a Linux AppImage (`.AppImage`) in `dist/`. To build a portable Windows `.exe`, use:

```sh
npm run dist:win:portable
```

The app icons are generated from the logo with:

```sh
npm run icons:generate
```

Cross-platform builds are most reliable on their target operating systems. The GitHub Actions workflow builds each package on a matching Windows, macOS, or Linux runner.

## Data and notifications

Desktop data is saved locally on the device; it is not synced to a server. Use the app's backup export to move data between devices. Browser storage and desktop-app storage are separate.

Desktop notifications require operating-system permission and Dayforge to be running. Closing the app stops reminders.

## Project files

- `dayforge_plus_offline_planner-v3.html` — planner interface and app logic
- `Dayforge Logo.png` — app branding
- `electron/` — desktop main and preload processes
- `build/` — generated platform icons
- `.github/workflows/build-desktop.yml` — cross-platform desktop build workflow

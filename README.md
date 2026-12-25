# DAYFORGE

An offline-first personal life, mind, and study companion built as a single-file HTML/CSS/JS app (`dayforge_human_companion.html`), designed to be used in a browser or wrapped into a Windows desktop app.

## Features

- **Natural-language brain dump (`Today & Mind`)**: Type thoughts in plain text (for example, `dentist friday 3pm, groceries $42, renew passport, drank 2 glasses of water`) and route items into **Calendar**, **To do**, **Money**, and **Habits**.
- **Daily care rituals**:
  - **Pour a glass**: Water intake tracker (`3 of 8` default) with increment and reset controls.
  - **Breathe for a minute**: 4-second inhale / 6-second exhale ring that tracks meditation minutes.
  - **Drag the moon**: Sleep hours slider (`5h 30m` default) with a 7-day bar chart.
- **Check-in & ephemeral diary**: 5-level mood selector (*Rough* to *Great*), daily note, and a **Dear diary** modal that clears on close without saving or sending.
- **Week board & Sunday closer (`Week & Sunday`)**: Drag or tap backlog chips (*Work, Errands, Laundry, Dentist, Call mom, Read 12 pages*) into **Mon–Sun**, plus a 3-part Sunday Close (*what went well, what can wait, what’s next*).
- **Future Planner (`Future Planner`)**: Monthly calendar view with per-day task/quest scheduling.
- **Money & budget (`Money & Budget`)**: Left-to-spend tracker (`$497` starting balance with sample expenses) and a live category pie chart.
- **Reading shelf & ribbon (`Reading Shelf`)**: Page ribbon progress (`268` of `416` default) and an interactive 24-book 2026 shelf.
- **Give It a Year (`Give It a Year`)**: Day 1–365 scrubber estimating earned days off (1 per 7 days), books finished, hours moved, and journal lines.
- **Excel Sheet View & Graphs**: Tabular activity log with `.xls` export and print/PDF support, plus Pie and Donut breakdowns.
- **Sealed Days Archive**: Past days auto-seal after midnight (and can be sealed manually) for review and export.
- **Your Room & Pins**: Switch themes (*Mocha Cream*, *Plum Night*, *Sage Morning*, *Blush*, *Midnight*) and pin photos with next steps.

## Run Locally

1. Open `dayforge_human_companion.html` in any modern browser, or serve the folder locally.
2. State is persisted in `localStorage` under `dayforge-human-v1`.

## Package for Windows (Tauri)

1. Install **Node.js (LTS)**, **Rust (`rustup`)**, and **Visual Studio C++ Build Tools**.
2. Scaffold the desktop wrapper:
   ```bash
   mkdir dayforge-win && cd dayforge-win
   npm create tauri-app@latest



   

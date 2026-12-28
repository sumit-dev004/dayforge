# Dayforge

Dayforge is an offline-first planner that runs locally in a browser.

## Features

- Five focused areas: Dashboard, Planning, Journal, History, and Settings
- Day, week, month, and year progress charts
- Date-based task, habit, routine, and study-session planning
- Read-only past days to preserve completed records
- Goals, reminders, syllabus topics, mock tests, and revision notes
- Near-full-screen daily reports with a time-ordered schedule and a separate Journal & Memories section; status controls remain available for scheduled activities
- Category-separated report and history tables for plans, progress, check-ins, and journal entries
- Searchable day history with Excel and print/PDF exports
- Journal check-ins, reflection summaries, searchable memory cards, and photo previews
- Journal Excel and print/PDF exports include uploaded photos
- Cross-platform operating-system reminder notifications when supported and Dayforge is running
- Automatic local JSON text-file saving where the browser supports it, with browser storage fallback
- Plain-text and JSON backup export, plus backup restore
- Separate Settings page for profile, compact/comfortable layout, reduced motion, file connections, and data deletion
- Monochrome workspace styling with color reserved for category and status cues
- First-use name and email setup, followed by an optional, skippable quick guide

## Run

Keep `Dayforge Logo.png` beside `dayforge_plus_offline_planner-v3.html`, then open the HTML file in a modern browser. Data is stored in browser storage by default. In **Settings**, choose a JSON text file to enable automatic file saving when supported; the app will ask before loading data already in that file. Browser storage remains a fallback. If direct file access is unavailable, use **Export TXT** or **Export JSON** for a portable backup and import either JSON-formatted file from Settings.

Settings also lets you choose compact or comfortable spacing, reduce motion, disconnect a file without changing it, or permanently delete the planner data. Deletion requires confirmation and clears both browser storage and a connected data file.

Enable operating-system reminder alerts from **Settings > Desktop notifications**. Browser and operating-system permission are required. As an offline HTML app, Dayforge cannot deliver reminders after it is closed; that requires a packaged desktop background service.

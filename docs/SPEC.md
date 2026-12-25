# Version one spec

## Platform
Home Screen web app, not a native widget. One tap on the icon opens the Tap screen.

## Data
- Button: id, name (max 24 characters), emoji, colour, shown or hidden.
- Tap: button id, timestamp, optional words (max 40 characters).
- Settings: theme, appearance (system, light or dark), sound and vibration on or off.

## Years
- Every tap is kept. A year is a filter over tap dates.
- Settings: a year is January to December, or a school year (September 1 to August 31).
- Peek and Wrap: a picker for past years, shown once there is one. Past years are view-only.
- Tap: in a new year's first month, a notice that last year's Wrap is ready (needs 3 taps), until opened or dismissed. Below the buttons, a closable note says counts started fresh and links to last year in Peek.
- Tap, Peek and totals count the current year. During a new year's first month the Wrap opens on the year just finished.

## Screens
- First launch: a welcome below the buttons (what it is, how to use it, add to Home Screen) until closed.
- Tap: only the button area, with the appearance icon. Six buttons a page with ‹ › arrows, "Add a button" last, undo back to zero, optional words after a tap.
- Settings: sound and vibration, themes, refresh, sample data (two years), Reset to zero (taps only) and Reset app (back to new). Save backup and Restore (a text file the user keeps; Restore replaces everything after a confirm).
- Buttons: one starter (Took a risk), tap-to-add ideas, unlimited custom buttons. Each can be edited, hidden or deleted (deleting removes its taps, after a panel offering Hide and then a confirm).
- Peek: tallies, gone quiet (45 days), latest notes.
- Wrap: story cards; share any card as a 1080 x 1920 image. The preview warns when a card shows notes or a button the user named.
- Themes: green and blue by default; Bubblegum, Primary Pop, Fall, Sunset, each with light and dark. Appearance follows the system unless changed, from Settings or the icon on Tap. Share cards stay light.

## Limits
- iPhones don't support vibration from web pages.
- No push notifications without a server. In December, show a banner when the app opens.
- Data lives on one device and can be lost unless the user saves a backup file.

## Next
1. Test on real phones: install, offline, sound, sharing, data surviving a restart.
2. December banner.

## Later
Home Screen widget, photos and voice notes, goals, School Year Wrap.

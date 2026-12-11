# Swapcard Slot Checker

On the attendee list, click **Next free** on a person’s card to open a draft with that person. The extension checks the time again and selects it if both attendees are still free. Cards show the date, start time, and time zone as you scroll.

On an attendee’s profile, the **Next conflict-free time** button opens the same draft.

Open **Meet** to see the full list. Click any time in **Times without a conflict** to select it in Swapcard’s **Date & time** field. A check mark identifies your selection. Choose a location and send the request when you are ready.

## Install in Chrome or Arc

1. Download the **swapcard-slot-checker** ZIP from the [latest release](https://github.com/kaustubhkislay/swapcard-slot-checker/releases/latest).
2. Extract the ZIP into a folder you can keep on your computer.
3. Enter `chrome://extensions` in the address bar.
4. Turn on **Developer mode**.
5. Click **Load unpacked**.
6. Select the extracted folder that contains `manifest.json`.
7. Reload your conference tab at `app.swapcard.com`.
8. Open the attendee list for your event.

If you cloned this repository, select its `extension` folder in step 6.

## Read the results

The extension checks your **Manage availability** settings. It skips times you marked unavailable and times that overlap your one-to-one meetings. Your conference sessions, roundtables, and group meetings can overlap a suggested time if Swapcard offers that time for the pair. The checker still counts the other attendee’s conflicts. Swapcard’s own draft can display a warning about a session you attend.

When a full scan finds no common free time, expand the conflict label on a card, profile, or meeting draft.

- **Yellow** identifies a time that overlaps the other attendee’s scheduled sessions. Swapcard keeps their session titles private.
- **Red** identifies a time that overlaps one of your one-to-one meetings. It names your meeting partner and flags any session conflict on the other attendee’s schedule.
- **Gray** identifies a meeting on your schedule when Swapcard cannot confirm the other attendee’s availability.

The list shows session alternatives first, then one-to-one alternatives. Times within each group appear in chronological order. Changing or cancelling a commitment is a separate action in Swapcard.

The panel lists the day, start time, end time, and the time zone you selected in Swapcard. If Swapcard does not supply a time zone, the panel uses your browser’s time zone. **No conflict** means the offered time meets the availability rules above. External calendar commitments only count if Swapcard knows about them.

**Conflict** means Swapcard reported an overlap. **Unverified** means the check failed or returned incomplete data. **Recheck** starts a fresh scan. Closing the dialog stops the scan. If the full list fails to load, the extension checks Swapcard’s suggested times and reports the limited coverage.

## How it works

The extension runs on `https://app.swapcard.com`. It uses Swapcard’s query client and the two event participant IDs. On lists that offer **Book a meeting**, it checks up to two visible cards at once. For cards and profiles, it checks future slots in chronological order and stops at the first clear time. In a meeting form, it checks the available slots one at a time.

The extension keeps results in memory for the current list, profile, or dialog. Only you can send the meeting request. The adapter in `src/swapcard.js` depends on the structure of Swapcard’s web app. A change to that structure can require an extension update.

## Build and test

Run `npm ci` to install the development dependencies. Run `npm run build` to rebuild the extension.

Run `npx playwright-core install chromium` to install the test browser. Run `npm test` to load the extension into a temporary Chromium profile. To use an existing Chromium installation, set `CHROMIUM` to its executable path.

The tests use a local fixture with React, Apollo Client, and simulated Swapcard responses. They do not require a conference account.

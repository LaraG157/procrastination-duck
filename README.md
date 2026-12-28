# Procrastination Duck

A desktop duck that gets sad when you procrastinate. Works on Windows and Mac.

## Run it
1. Install Node.js (LTS) from https://nodejs.org
2. In this folder:

       npm install --save-dev electron
       npm start

Run `npm test` to check the mood logic.

## Mac permissions
Allow your terminal (or VS Code) when macOS asks to control System Events. If the
duck never reacts to websites, also enable it under System Settings > Privacy &
Security > Accessibility, then restart it.

## Customise
Edit `config.json` to change the distracting words and how fast the mood moves.
A word matches the app name or window title, so a lecture on YouTube counts too.

## Privacy
Window titles are checked on your computer and are not saved or sent anywhere.

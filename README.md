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

## Duck Diary
Click the duck to open your stats in the browser. They are saved in `stats.json` in the
app's data folder on your computer. The page only works while the duck is running.
Drag the duck by its speech bubble.

## Customise
Edit `config.json` to change the distracting words and how fast the mood moves.
A word matches the app name or window title, so a lecture on YouTube counts too.

## Privacy
Window titles are checked on your computer and are not saved or sent anywhere. The
diary keeps only times and which words from `config.json` matched.

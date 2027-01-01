# Telegram To-Do Web App

A small front-end prototype for a Telegram Mini App. The current JavaScript
supports a simple task list in the open page; it does not connect to a bot
backend or save tasks between page loads.

## Features in the current script

- Add a non-empty task
- Mark a task complete or incomplete
- Remove a task
- Expand the Telegram Mini App view when opened inside Telegram

## Tech stack

- HTML and CSS
- Vanilla JavaScript
- Telegram Web Apps JavaScript API

## Current limitation

`index.html` is empty in this repository, so the task UI is not wired up and
the project does not run as a working web app yet. The page needs an input
with ID `taskInput`, a list with ID `taskList`, an Add button that calls
`addTask()`, and links to `style.css` and `script.js`. Load the Telegram Web
Apps script before `script.js`:

```html
<link rel="stylesheet" href="style.css">
<input id="taskInput" type="text">
<button type="button" onclick="addTask()">Add task</button>
<ul id="taskList"></ul>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<script src="script.js"></script>
```

The tasks are held only in the current page; there is no persistence,
authentication, or Telegram bot/server integration.

## Run and connect

1. Add the HTML entry page described above.
2. Serve the static files locally while developing:

   ```sh
   python -m http.server 8000
   ```

3. For use as a Telegram Mini App, deploy the page over HTTPS and configure
   that URL as a Web App button or menu entry for a Telegram bot. Then open the
   button in Telegram to access `Telegram.WebApp`.

There is no package manager or build step in the current project.

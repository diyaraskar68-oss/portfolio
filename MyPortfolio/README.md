# Notes Tracker (Flask + Vanilla JS)

Small working demo app:
- Backend: Python + Flask
- Frontend: HTML + JavaScript
- Auth: **username + password stored in cookies** (as requested)
- Storage: notes saved in a server-side JSON file (`data/notes.json`)

## Run it

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Then open `http://127.0.0.1:5000`.

## Files

- `app.py`: Flask server + JSON persistence
- `static/index.html`: UI
- `static/app.js`: frontend logic (login + CRUD)
- `data/users.json`: user registry (plain password match)
- `data/notes.json`: notes (per-user array)

## Important security note

Storing passwords in cookies is unsafe for real applications. This project implements it only because it was explicitly requested.

that text up there was AI

crazy to think an ai can make this
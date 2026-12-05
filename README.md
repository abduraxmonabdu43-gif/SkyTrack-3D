# SkyTrack 3D — Fixed

The startup behavior has been adjusted so the realistic Earth globe is visible immediately when the page opens.

## Files
- `index.html` — main page
- `style.css` — styles
- `app.js` — application scripts, combined in their original order
- `images/` — local image assets folder
- `Dockerfile`, `compose.yaml`, `nginx.conf`, `.dockerignore` — Docker/Nginx deployment files

## Run locally
Open `index.html` in a modern browser. Internet is required for the external Three.js library loaded from cdnjs.

## Run with Docker Compose
```bash
docker compose up -d --build
```
Then open `http://localhost:8080`.

To stop:
```bash
docker compose down
```

Note: Flight information is simulated, not a verified live aviation feed.

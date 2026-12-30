# Portfolio backend

FastAPI boilerplate for serving portfolio content to a vanilla HTML/CSS/JS frontend. Content editing is intended to happen through FastAPI's `/docs`; service functions are deliberate stubs.

## Run with Docker Compose

1. Copy `.env.example` to `.env` and replace `ADMIN_API_KEY` with a long random value.
2. Start the API and MongoDB:

   ```sh
   docker compose up --build
   ```

3. Open the interactive API docs at <http://localhost:8000/docs>.

MongoDB is only available on the Compose network. Its data persists in the `mongo_data` named volume. Uploaded files are mounted from `./uploads`.

## Run the API locally

Start MongoDB separately, set `MONGO_URL` to its reachable URL in `.env`, then run:

```sh
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Routes

- Public reads: `GET /health`, `/portfolio`, `/projects`, `/projects/{project_id}`, `/certs`, `/experience`, `/achievements`.
- Admin writes: `POST`, `PATCH`, and `DELETE` on content collections; `POST /uploads`.
- For admin routes, use the value of `ADMIN_API_KEY` as a Bearer token in `/docs`.

All content service operations currently raise `NotImplementedError`. Implement the services before using the content routes. The health route and MongoDB lifecycle are wired.

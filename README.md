# Notes API (Express + In-Memory Storage)

A simple RESTful Notes API built with Node.js and Express supporting Create, Read, Update, and Delete operations using in-memory storage.

## Setup

```bash
npm install
npm start
```

Server runs at `http://localhost:3000`.

## Endpoints

- `GET /` — Health check
- `GET /notes` — Get all notes
- `GET /notes/:id` — Get a single note by ID
- `POST /notes` — Create a note (`{ "title": "...", "content": "..." }`)
- `PUT /notes/:id` — Update a note by ID
- `DELETE /notes/:id` — Delete a note by ID

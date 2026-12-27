# Assignment 2 - Contacts API with Express (MVC)

- **Full name:** Baiguzhinov Alan
- **Group:** SE-2531
- **Last digit of student ID:** 8
- **Variant:** 8 - Contacts (`/api/contacts`)

## Install and run

```bash
npm install
npm start
npm run dev
```

The server listens on `process.env.PORT` or `3000`.

## Endpoints

- `GET /` - API info
- `GET /api/contacts` - list, optional `?group=` filter
- `GET /api/contacts/:id` - get one
- `POST /api/contacts` - create
- `PUT /api/contacts/:id` - replace
- `PATCH /api/contacts/:id` - partial update
- `DELETE /api/contacts/:id` - delete

## Architecture

A request goes through the request ID and logger middleware, and `express.json()` puts the body into `req.body`. The router mounted at `/api/contacts` matches the method and path and runs the validation middleware for POST, PUT and PATCH. The controller reads the request, calls the model and sends the JSON response. The model reads and writes `data/contacts.json` and holds the validation rules. Unknown paths reach the not-found middleware, and errors reach the error handler registered last.

## What Express replaced

1. Manual URL parsing and route matching is now `express.Router()` with `req.params` and `req.query`.
2. Reading the body from the stream by hand is now `express.json()`.
3. `sendJson` with `res.writeHead` is now `res.status().json()`.
4. The top-level `try/catch` is now an error-handling middleware that also receives async errors.

## AI usage statement

<напиши честно, что использовал и для чего>
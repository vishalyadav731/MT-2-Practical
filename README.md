# Library Management API

A REST API built with Node.js, Express, MongoDB, and Mongoose for managing library books.

## Requirements

- Node.js 20.19 or later
- MongoDB running at `mongodb://127.0.0.1:27017`

The API connects to the `libraryDB` database and stores `Book` documents in the `books` collection.

## Setup

```bash
npm install
npm start
```

The server listens on port `3000` by default. Set the `PORT` environment variable to use another port.

## Endpoints

### Add a book

`POST /books`

```json
{
  "title": "Wings of Fire",
  "author": "A.P.J. Abdul Kalam",
  "genre": "Autobiography",
  "publishedYear": 1999
}
```

Returns the created book with status `201`.

### List books

`GET /books`

Returns all books with status `200`.

### Update a book

`PUT /books/:id`

Send any fields to update, for example:

```json
{
  "genre": "Biography",
  "publishedYear": 2000
}
```

Returns the updated book with status `200`. Returns `404` when no book exists for the ID and `400` for an invalid ID or input.

### Delete a book

`DELETE /books/:id`

Returns a success message with status `200`, or `404` when no book exists for the ID. Invalid IDs return `400`.

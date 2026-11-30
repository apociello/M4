# Bookshelf

A personal book library built with React, Vite and json-server.

## Features

- Add books with a validated form (title, author, ISBN and status)
- ISBN check digit validation, so typos are caught before saving
- Mark each book as pending, reading or read
- Filter the shelf by status, with a live book count
- Delete books, with a confirmation first
- Book covers from Open Library, with a placeholder when there is none
- API responses validated with Zod, so corrupt data shows an error instead of breaking the UI
- Loading, error, empty and success states

## Built with

- React 19
- Vite
- CSS
- React Hook Form + Zod
- TanStack Query
- json-server
- [Open Library Covers API](https://openlibrary.org/dev/docs/api/covers)

## Getting started

```bash
npm install
cp .env.example .env
npm run api   # json-server on http://localhost:4000
npm run dev   # in a second terminal
```

## AI usage

This is a university project for a web development course built around
working with AI.

I worked with Claude Code during the whole project. It helped me implement
the features and explained every new concept along the way.

## Autopsy

1. After adding, updating or deleting a book, I invalidate the `['books']`
   query and the list is fetched again. I could update the cache by hand with
   `setQueryData` or optimistic updates, and save a request, but invalidating
   keeps the list always in sync with the server and the code much simpler.

2. Covers are a plain `<img>` pointing to Open Library by ISBN, not a request
   through the service layer and TanStack Query. The browser already loads and
   caches images, and if there is no cover the 404 fires `onError` and I show
   a placeholder. Fetching it myself would add code for the same result.

# Stage 9: AI log

## Tools
- Claude

## Key requests

### 1. Fixing the CORS error and showing the server's error message in the detail page
- Asked: Why does the browser block requests from `localhost:5173` to my Express API on `localhost:3001`, and why does `/sateliti/999` still show only "Eroare server: 404"?
- Got: `app.use(cors({ origin: "http://localhost:5173" }))` placed before the routes in `app.js`, and `request()` in `api.js` reading `body.error` from the `{ "error": "..." }` response.

## What I learned / what did not work
I learned that different ports mean different origins, so CORS can only be fixed on the server, not in React. I also learned that `res.json().catch(() => ({}))` keeps the generic message when an error response has no JSON body, so the detail page now shows "Satelitul nu există".
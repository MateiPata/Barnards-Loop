# Stage 11: AI log

## Tools
- Claude

## Key request
- Asked: How do I show the user's name and a logout button in my existing header, and hide "Panou Sateliți" and "Hartă" for visitors?
- Got: `useAuth()` in `Layout.jsx`, the private links inside `{user && (...)}`, and the name + "Ieșire" button in `navRight`, next to the theme toggle.
- Changed: I also moved `/harta` inside `ProtectedRoute`, because the map calls `GET /sateliti`, which now needs a token.

## What I learned
A JWT is signed, not encrypted: anyone can read its content, but nobody can change it without `JWT_SECRET`. The user id must come only from the token, never from the request body.
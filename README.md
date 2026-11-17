# Bookiverse
 - A simple book finder website using Open Library for book search, genres, covers, and discovery. Quotes come from ZenQuotes.

### LOCAL SETUP
 - In `server`, install dependencies and run `npm run dev` (port 8085).
 - In `frontend`, install dependencies, set `VITE_SERVER_URL=http://localhost:8085` in `.env.local`, and run `npm run dev`.
 - The backend defaults to `https://openlibrary.org`; `OPEN_LIBRARY_URL` can override it. Set `MY_EMAIL` for the Open Library User-Agent contact.
 - Google Books API keys are no longer needed by the running application.
 - Genre and discovery responses are cached for five minutes. Discovery chooses a random subject and requests randomly sorted books from that subject.

### CUSTOM UI
 - my goal is to understand react UI development although i think these days react ui libraries matters more. but its fun so i will continue to built it customly. 

### TODO:
 - actions buttons e.g like, bookmark, add to favorites, view details modal
 - fix pagination.
 - make a homepage 
 - make a profilepage
 - make a bookdetailspage

### LEARNED / WILL DO:
 - don't just assign class selectors to all divs or whatnot, consider if it will be a id. change it bro.

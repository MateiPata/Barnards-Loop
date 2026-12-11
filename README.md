# Barnard's Loop

A satellite constellation fleet manager to track telemetry status, operational modes, and orbital parameters for mission control operators.

## Data model (work in progress)

| Field | Type | Notes |
| ----------- | ------------ | ------------------------------------ |
| name | text | required, max 100 chars (Satellite ID/Name) |
| noradId | number | unique catalog number, positive integer |
| isOperational | boolean | toggled from the list, default true (Operational vs Maintenance) |
| orbitType | fixed values | LEO, MEO, GEO, HEO, SSO (with dedicated CSS badges) |
| altitudeKm | number | mean orbital altitude in km (positive integer) |
| missionType | relation | Communications, Earth Observation, Navigation, Scientific (week 10) |
| user | relation | ground flight operator owning the entry (week 11) |

Sample data used across all stages:
1. AeroSat-1X, NORAD: 54891, active, LEO, Alt: 550 km, Communications, 2024
2. Sentinel-Alpha, NORAD: 43120, done, MEO, Alt: 20200 km, Earth Observation, 2021
3. GeoRelay-01, NORAD: 39845, active, GEO, Alt: 35786 km, Navigation, 2019

## How to run
cd frontend
npm install
npm run dev
Then open the address printed in the terminal (http://localhost:5173).

## AI usage

| Tool | Used for |
| -------------- | ----------------------------------------- |
| ChatGPT / Gemini | Theme data modeling, CSS Grid/Flexbox layout, dark/light theme calibration, immutable JavaScript functions, React component extraction, and state/event debugging |

Details per stage: see the `ai-log/` folder.

## Verification table (Stage 1)

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/MateiPata/Barnards-Loop/blob/1497d6ffe00948e2da58433717b92810d6cbdcb6/README.md?plain=1#L1-L35) | read |
| S1-R2 | AI usage section | [README.md#ai-usage](https://github.com/MateiPata/Barnards-Loop/blob/1497d6ffe00948e2da58433717b92810d6cbdcb6/README.md?plain=1#L25-L28) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/MateiPata/Barnards-Loop/blob/1497d6ffe00948e2da58433717b92810d6cbdcb6/ai-log/stage-01.md?plain=1#L1-L7) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html#L18-L105](https://github.com/MateiPata/Barnards-Loop/blob/1497d6ffe00948e2da58433717b92810d6cbdcb6/index.html#L1-L148) | open the page |
| S1-R5 | finished card looks different | [style.css#L316-L324](https://github.com/MateiPata/Barnards-Loop/blob/1497d6ffe00948e2da58433717b92810d6cbdcb6/style.css#L316-L324) | look at the card (`.done`) |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css#L364-L383](https://github.com/MateiPata/Barnards-Loop/blob/1497d6ffe00948e2da58433717b92810d6cbdcb6/style.css#L364-L383) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css#L33-L51](https://github.com/MateiPata/Barnards-Loop/blob/1497d6ffe00948e2da58433717b92810d6cbdcb6/style.css#L33-L51) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [Commit Link](https://github.com/MateiPata/Barnards-Loop/commit/1497d6ffe00948e2da58433717b92810d6cbdcb6) | commit history |

---

## Stage 2: data logic
Plain JavaScript, no DOM. `sateliti.js` holds the array and the functions
that read and change it. Results are printed in the browser console (F12).

## Verification table (Stage 2)

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S2-R1 | JS file linked, logs on page load | [index.html#L140](index.html) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [sateliti.js#L6-L35](sateliti.js) | read |
| S2-R3 | list, count, search, add, toggle, delete | [sateliti.js#L44-L126](sateliti.js) | console output |
| S2-R4 | add rejects empty name and invalid tag | [sateliti.js#L73-L87](sateliti.js) | last console lines |
| S2-R5 | original array unchanged after add | [sateliti.js#L143-L144](sateliti.js) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](README.md), [ai-log/etapa-02.md](ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [Commit Link](https://github.com/) | commit history |

---

## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S3-R1 | npm run dev starts without errors | [frontend/package.json](frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx#L295](frontend/src/App.jsx#L295), [frontend/src/App.jsx#L466-L476](frontend/src/App.jsx#L466-L476) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx#L5-L60](frontend/src/App.jsx#L5-L60) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](frontend/.gitignore) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](README.md), [ai-log/etapa-03.md](ai-log/etapa-03.md) | read |
| S3-R7 | commit “Stage 3” pushed | [Commits](../../commits/main) | commit history |

---

## Stage 4: components
The list is rendered from the data, through two components:
- `SatelitList` receives the whole array and renders one card per item
- `SatelitCard` receives a single item through props and displays it

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](frontend/src/components/) | open folder |
| S4-R2 | card receives data through props | [frontend/src/components/SatelitCard.jsx#L21-L157](frontend/src/components/SatelitCard.jsx#L21-L157) | read |
| S4-R3 | map + key={id}, no console warnings | [frontend/src/components/SatelitList.jsx#L22-L37](frontend/src/components/SatelitList.jsx#L22-L37) | F12, Console |
| S4-R4 | message for empty list | [frontend/src/components/SatelitList.jsx#L15-L19](frontend/src/components/SatelitList.jsx#L15-L19) | set array to [] |
| S4-R5 | state changes the card look | [frontend/src/components/SatelitCard.jsx#L37-L43](frontend/src/components/SatelitCard.jsx#L37-L43) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](README.md), [ai-log/etapa-04.md](ai-log/etapa-04.md) | read |
| S4-R7 | commit “Stage 4” pushed | [Commits](../../commits/main) | commit history |

---

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix.

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S5-R1 | list kept in useState, in App | [frontend/src/App.jsx#L123](frontend/src/App.jsx#L123) | read |
| S5-R2 | toggling changes state and card look | [frontend/src/App.jsx#L177-L181](frontend/src/App.jsx#L177-L181), [frontend/src/components/SatelitCard.jsx#L55-L59](frontend/src/components/SatelitCard.jsx#L55-L59) | click a checkbox |
| S5-R3 | delete removes the item | [frontend/src/App.jsx#L183-L189](frontend/src/App.jsx#L183-L189), [frontend/src/components/SatelitCard.jsx#L115-L122](frontend/src/components/SatelitCard.jsx#L115-L122) | click Delete |
| S5-R4 | header counter derived, not in state | [frontend/src/App.jsx#L295](frontend/src/App.jsx#L295) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [frontend/src/App.jsx#L177-L265](frontend/src/App.jsx#L177-L265) | read |
| S5-R6 | light / dark toggle: state + data-theme on html | [frontend/src/App.jsx#L289-L293](frontend/src/App.jsx#L289-L293), [frontend/src/App.css#L33-L79](frontend/src/App.css#L33-L79) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](README.md), [ai-log/etapa-05.md](ai-log/etapa-05.md) | F12, Console |
| S5-R8 | commit “Stage 5” pushed | [Commits](../../commits/main) | commit history |

---

## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load and shows a loading state and an error state.

    npm run api   # terminal 1, http://localhost:3001
    npm run dev   # terminal 2, http://localhost:5173

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S6-R1 | npm run api starts, route shows JSON | [frontend/package.json](frontend/package.json), [frontend/db.json](frontend/db.json) | open localhost:3001/sateliti |
| S6-R2 | data no longer in React code | [frontend/src/App.jsx#L86](frontend/src/App.jsx#L86) | read (`useState([])`) |
| S6-R3 | loading message while waiting | [frontend/src/App.jsx#L661-L663](frontend/src/App.jsx#L661-L663) | --delay 4000 |
| S6-R4 | error message when API is down | [frontend/src/App.jsx#L664-L669](frontend/src/App.jsx#L664-L669) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [frontend/src/api.js#L1-L21](frontend/src/api.js#L1-L21), [frontend/.env.example](frontend/.env.example) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](README.md), [ai-log/etapa-06.md](ai-log/etapa-06.md) | read |
| S6-R7 | commit “Stage 6” pushed | [Commits](../../commits/main) | commit history |

---

## Stage 7: form and validation
Satellites can be added from the page. The form is controlled and validated, and every change (add, toggle, delete) goes to the API before it shows up in the list.

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S7-R1 | controlled form: value + onChange on every field | [frontend/src/components/SatelitForm.jsx#L37-L295](frontend/src/components/SatelitForm.jsx#L37-L295) | read |
| S7-R2 | empty title shows an error, nothing is sent | [frontend/src/components/SatelitForm.jsx#L83-L94](frontend/src/components/SatelitForm.jsx#L83-L94) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [frontend/src/App.jsx#L117-L120](frontend/src/App.jsx#L117-L120), [frontend/src/api.js#L21-L26](frontend/src/api.js#L21-L26) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [frontend/src/App.jsx#L123-L154](frontend/src/App.jsx#L123-L154) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [frontend/src/components/SatelitForm.jsx#L96-L143](frontend/src/components/SatelitForm.jsx#L96-L143) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](tw.json), [frontend/src/components/SatelitCard.jsx#L47-L129](frontend/src/components/SatelitCard.jsx#L47-L129) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](README.md), [ai-log/etapa-07.md](ai-log/etapa-07.md) | read |
| S7-R8 | commit “Stage 7” pushed | [Commits](../../commits/main) | commit history |

---

## Stage 8: routing and detail page
Multi-page navigation behind React Router with a shared `Layout`: the satellite list (`/`), a detail page at `/sateliti/:id`, the 2D/3D orbital visualizer (`/harta`), an about page (`/despre`), and a 404 page (`*`). Component styles moved to CSS Modules, keeping only theme variables and shared classes in `index.css`.

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S8-R1 | header navigation changes page without reload | [frontend/src/App.jsx](frontend/src/App.jsx), [frontend/src/components/Layout.jsx#L70-L96](frontend/src/components/Layout.jsx#L70-L96) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [frontend/src/components/SatelitCard.jsx#L66-L72](frontend/src/components/SatelitCard.jsx#L66-L72), [frontend/src/pages/SatelitDetaliuPage.jsx](frontend/src/pages/SatelitDetaliuPage.jsx) | click a satellite name |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [frontend/src/pages/SatelitDetaliuPage.jsx#L13-L49](frontend/src/pages/SatelitDetaliuPage.jsx#L13-L49) | refresh `/sateliti/1`, open `/sateliti/999` |
| S8-R4 | unknown URL shows the app 404 page | [frontend/src/App.jsx#L47](frontend/src/App.jsx#L47), [frontend/src/pages/NotFoundPage.jsx](frontend/src/pages/NotFoundPage.jsx) | open `/ceva` |
| S8-R5 | each component has its `.module.css`; `index.css` only shared styles | [frontend/src/components/](frontend/src/components/), [frontend/src/pages/](frontend/src/pages/), [frontend/src/index.css](frontend/src/index.css) | read |
| S8-R6 | `data-testid` attributes from tables 7.3 and 8.2; detail route `/sateliti/:id` | [frontend/src/components/Layout.jsx](frontend/src/components/Layout.jsx), [frontend/src/components/SatelitCard.jsx](frontend/src/components/SatelitCard.jsx), [frontend/src/pages/SatelitDetaliuPage.jsx](frontend/src/pages/SatelitDetaliuPage.jsx), [frontend/src/pages/NotFoundPage.jsx](frontend/src/pages/NotFoundPage.jsx) | `querySelector` in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](README.md), [ai-log/etapa-08.md](ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [Commits](../../commits/main) | commit history |

---

## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST
routes for `/sateliti`, server side validation and CORS. Data is still kept
in memory and resets on restart.

## How to run
    cd backend && npm install && npm run dev          # terminal 1, port 3001
    cd frontend && npm install && npm run dev         # terminal 2, port 5173

## Verification table (Stage 9)

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json](backend/package.json), [backend/src/server.js](backend/src/server.js) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [backend/src/routes/sateliti.js#L97-L154](backend/src/routes/sateliti.js#L97-L154) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [backend/src/validation.js#L49-L114](backend/src/validation.js#L49-L114) | POST with empty nume |
| S9-R4 | React app works with json-server removed | [frontend/package.json](frontend/package.json), [frontend/src/api.js#L10-L14](frontend/src/api.js#L10-L14) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [backend/src/app.js#L9](backend/src/app.js#L9) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](README.md), [ai-log/etapa-09.md](ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [Commits](../../commits/main) | commit history |

---

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables (`users`, `misiuni`,
`sateliti`), with foreign keys, parameterized queries and a JOIN that brings
the mission name with every satellite. Editing and deleting are done on the
detail page.

## How to run
    cp .env.example .env && docker compose up -d
    cd backend && cp .env.example .env && npm install && npm run dev
    cd frontend && npm install && npm run dev

## Verification table (Stage 10)

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L17-L56](database/schema.sql#L17-L56) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml#L17-L21](docker-compose.yml#L17-L21) (volume) | restart, refresh |
| S10-R3 | list shows the mission name via JOIN | [backend/src/routes/sateliti.js#L12-L19](backend/src/routes/sateliti.js#L12-L19) (SELECT_SATELIT) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [frontend/src/pages/SatelitDetaliuPage.jsx#L46-L59](frontend/src/pages/SatelitDetaliuPage.jsx#L46-L59) | try each |
| S10-R5 | no SQL built from client values | [backend/src/routes/sateliti.js](backend/src/routes/sateliti.js) (all queries use ?) | search for ${ in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](.gitignore), [backend/.env.example](backend/.env.example) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md](README.md), [ai-log/etapa-10.md](ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [Commits](../../commits/main) | commit history |

---

## Stage 11: authentication
Register and login with hashed passwords and JWT. Every task belongs to a user, and the user id always comes from the token, never from the request body. Demo accounts: ana@taskflow.local and bogdan@taskflow.local, password parola123.

## Verification table (Stage 11)

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [backend/src/routes/auth.js#L28-L58](backend/src/routes/auth.js#L28-L58), [database/schema.sql#L71-L76](database/schema.sql#L71-L76) | `SELECT parola_hash FROM users` |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [backend/src/routes/auth.js#L61-L78](backend/src/routes/auth.js#L61-L78) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [backend/src/app.js#L25](backend/src/app.js#L25), [backend/src/middleware/auth.js](backend/src/middleware/auth.js) | curl without header |
| S11-R4 | two users see different lists | [backend/src/routes/sateliti.js#L50-L56](backend/src/routes/sateliti.js#L50-L56) (`req.user.id`) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [backend/src/routes/sateliti.js#L34-L47](backend/src/routes/sateliti.js#L34-L47) (`loadSatelit`) | curl with Ana's token on Bogdan's id (4) |
| S11-R6 | user_id comes only from req.user.id | [backend/src/routes/sateliti.js](backend/src/routes/sateliti.js) | search for `DEMO_USER_ID`, `req.body.user_id` |
| S11-R7 | refresh keeps the session, logout closes it | [frontend/src/auth/AuthContext.jsx#L12-L26](frontend/src/auth/AuthContext.jsx#L12-L26), [frontend/src/components/Layout.jsx#L29-L32](frontend/src/components/Layout.jsx#L29-L32) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [README.md](README.md), [ai-log/etapa-11.md](ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [Commits](../../commits/main) | commit history |

---
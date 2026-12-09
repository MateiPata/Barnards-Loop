# Stage 10: AI log

## Tools
- Claude

## Key requests

### 1. Rewriting the sample data as SQL INSERT statements
- Asked: Turn my satellites from the stage 9 in-memory array into one `INSERT INTO sateliti (...) VALUES ...` for `database/schema.sql`, with `misiune_id` instead of the mission text and `TRUE/FALSE` for `mentenanta`.
- Got: One multi-row INSERT with the 15 columns in the same order as the table, the mission codes replaced by the ids from `misiuni`, and the strings quoted for SQL.
- Used: The INSERT at the end of `schema.sql`. I added a sixth satellite with `misiune_id` NULL myself, to show the effect of `LEFT JOIN`. The tables, foreign keys, Docker setup and routes I wrote following the stage guide.
- Changed or rejected: The answer used double quotes for text values; I changed them to single quotes, which is the SQL standard and works in every MariaDB mode.

## What I verified
- `docker compose down -v` and `docker compose up -d`: the container starts without SQL errors and the list in the UI shows the 6 satellites.
- Each satellite shows the right mission name (from the JOIN), and "Prototip-Zero" shows "Fără misiune".
- Add, toggle, edit and delete work from the UI, and the changes stay after restarting the backend and the container.
- `git ls-files | grep env` shows only the `.env.example` files.

## What I learned / what did not work
Matching 15 values to 15 columns for every row was tedious and easy to get wrong: one swapped pair (`anLansare` and `decommission`) would still be valid SQL. I learned that `schema.sql` runs only while the Docker volume is empty, so after every change to it I need `docker compose down -v`.
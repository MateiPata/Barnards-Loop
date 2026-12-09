# Stage 2: AI log

## Tools
- Gemini Argon 4.0

## Key requests

### 1. Realistic orbital values for the sample data
- Asked: Give me realistic NORAD catalog numbers and mean altitudes for one LEO, one MEO and one GEO satellite, so my three sample objects in `sateliti.js` do not use made-up numbers.
- Got: Typical altitudes (about 550 km for a LEO communications satellite, about 20 200 km for MEO navigation / observation, 35 786 km for GEO) and five-digit NORAD numbers in the range used by recent launches.
- Used: The altitudes 550, 20200 and 35786 and the NORAD numbers 54891, 43120 and 39845 in the `sateliti` array. The object structure, the functions and the validation I wrote myself.
- Changed or rejected: The answer also suggested real satellite names; I kept my own fictional names (AeroSat-1X, Sentinel-Alpha, GeoRelay-01).

## What I verified
- Opened `mockup/index.html`, F12 > Console: the names, the operational count and the search for "aero" are printed on page load.
- The altitude check in `adaugaSatelit` (minimum 100 km) does not reject any of the three sample values.
- After adding a satellite the new list has 4 items and the original array still has 3.

## What I learned / what did not work
Looking up the values by hand was slow, because each source gives a slightly different altitude. I learned that GEO is always 35 786 km (the orbit where the period equals one day), while LEO and MEO are ranges, so any value inside the range is correct.
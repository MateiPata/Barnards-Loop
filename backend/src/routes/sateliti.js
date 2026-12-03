import { Router } from "express";
import { parseId, valideazaSatelit } from "../validation.js";

const router = Router();

// Etapa 9: datele stau în memorie și se pierd la repornire (Etapa 10 le mută în MariaDB)
// Aceleași 5 elemente care erau în frontend/db.json
let sateliti = [
  {
    id: 1,
    nume: "AeroSat-1X",
    mentenanta: false,
    orbita: "leo",
    norad: 54891,
    altitudine: 550,
    viteza: 7.58,
    inclinatie: 53.2,
    misiune: "internet",
    model: "Eurostar-3000",
    operator: "SpaceX",
    locLansare: "Kennedy LC-39A",
    anLansare: 2024,
    decommission: 2031,
    imagine: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=120&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    nume: "Sentinel-Alpha",
    mentenanta: true,
    orbita: "meo",
    norad: 43120,
    altitudine: 20200,
    viteza: 3.87,
    inclinatie: 56,
    misiune: "observare",
    model: "Galileo-FOC",
    operator: "ESA / Copernicus",
    locLansare: "Kourou ELA-3",
    anLansare: 2021,
    decommission: 2030,
    imagine: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    nume: "GeoRelay-01",
    mentenanta: false,
    orbita: "geo",
    norad: 39845,
    altitudine: 35786,
    viteza: 3.07,
    inclinatie: 8.5,
    misiune: "positioning",
    model: "Eurostar-3000",
    operator: "Eutelsat / NASA",
    locLansare: "Kennedy LC-39A",
    anLansare: 2019,
    decommission: 2034,
    imagine: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=120&auto=format&fit=crop&q=80"
  },
  {
    id: 4,
    nume: "Helios-SSO-4",
    mentenanta: false,
    orbita: "sso",
    norad: 58102,
    altitudine: 780,
    viteza: 7.46,
    inclinatie: 98.5,
    misiune: "weather",
    model: "CubeSat-6U",
    operator: "NOAA / EUMETSAT",
    locLansare: "Vandenberg SLC-4E",
    anLansare: 2025,
    decommission: 2032,
    imagine: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=120&auto=format&fit=crop&q=80"
  },
  {
    id: 5,
    nume: "Molniya-Tundra-2",
    mentenanta: true,
    orbita: "heo",
    norad: 41908,
    altitudine: 18500,
    viteza: 4.01,
    inclinatie: 63.4,
    misiune: "comunicatii",
    model: "Eurostar-3000",
    operator: "ArcticCom",
    locLansare: "Cape Canaveral SLC-40",
    anLansare: 2020,
    decommission: 2028,
    imagine: "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=120&auto=format&fit=crop&q=80"
  },
];
let nextId = 6;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }
  const index = sateliti.findIndex((s) => s.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Satelitul nu există" });
  }
  return index;
}

// GET /sateliti
router.get("/", (req, res) => {
  res.json(sateliti);
});

// GET /sateliti/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(sateliti[index]);
});

// POST /sateliti
router.post("/", (req, res) => {
  const { erori, date } = valideazaSatelit(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const satelit = { id: nextId++, ...date };
  sateliti.push(satelit);
  res.status(201).json(satelit);
});

// PATCH /sateliti/:id (modificare parțială: bifare mentenanță sau editare din formular)
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaSatelit(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  sateliti[index] = { ...sateliti[index], ...date };
  res.json(sateliti[index]);
});

// DELETE /sateliti/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  sateliti.splice(index, 1);
  res.status(204).end();
});

export default router;
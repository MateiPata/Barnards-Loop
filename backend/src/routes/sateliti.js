import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaSatelit } from "../validation.js";

const router = Router();

// Etapa 10: utilizator demo fix. În Etapa 11 este înlocuit cu id-ul din token.
const DEMO_USER_ID = 1;

// JOIN cu misiuni, ca răspunsul să conțină și numele misiunii.
// m.cod AS misiune păstrează câmpul "misiune" folosit de filtrele din frontend.
const SELECT_SATELIT = `
  SELECT s.id, s.nume, s.mentenanta, s.orbita, s.norad, s.altitudine, s.viteza,
         s.inclinatie, s.misiune_id, m.cod AS misiune, m.nume AS misiune_nume,
         s.model, s.operator, s.locLansare, s.anLansare, s.decommission,
         s.imagine, s.created_at
  FROM sateliti s
  LEFT JOIN misiuni m ON m.id = s.misiune_id
`;

// MariaDB întoarce BOOLEAN ca 0 sau 1
function mapSatelit(row) {
  return { ...row, mentenanta: Boolean(row.mentenanta) };
}

async function getSatelit(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_SATELIT} WHERE s.id = ? AND s.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapSatelit(rows[0]) : null;
}

// Validează :id și încarcă satelitul, sau răspunde cu 400 / 404
async function loadSatelit(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const satelit = await getSatelit(id, DEMO_USER_ID);
  if (!satelit) {
    res.status(404).json({ error: "Satelitul nu există" });
    return null;
  }
  return satelit;
}

// GET /sateliti (întâi cei operaționali, apoi cei în mentenanță; cei mai noi primii)
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_SATELIT} WHERE s.user_id = ? ORDER BY s.mentenanta ASC, s.created_at DESC, s.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapSatelit));
});

// GET /sateliti/:id
router.get("/:id", async (req, res) => {
  const satelit = await loadSatelit(req, res);
  if (satelit) res.json(satelit);
});

// POST /sateliti
router.post("/", async (req, res) => {
  const { erori, date } = valideazaSatelit(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
  const [result] = await pool.query(
    `INSERT INTO sateliti
       (user_id, misiune_id, nume, mentenanta, orbita, norad, altitudine, viteza,
        inclinatie, model, operator, locLansare, anLansare, decommission, imagine)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      DEMO_USER_ID,
      date.misiune_id,
      date.nume,
      date.mentenanta,
      date.orbita,
      date.norad,
      date.altitudine,
      date.viteza,
      date.inclinatie,
      date.model,
      date.operator,
      date.locLansare,
      date.anLansare,
      date.decommission,
      date.imagine,
    ]
  );
  res.status(201).json(await getSatelit(result.insertId, DEMO_USER_ID));
});

// PATCH /sateliti/:id (modificare parțială: bifare sau editare din formular)
router.patch("/:id", async (req, res) => {
  const satelit = await loadSatelit(req, res);
  if (!satelit) return;

  const { erori, date } = valideazaSatelit(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date); // doar câmpurile acceptate de valideazaSatelit
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE sateliti SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), satelit.id, DEMO_USER_ID]
  );
  res.json(await getSatelit(satelit.id, DEMO_USER_ID));
});

// DELETE /sateliti/:id
router.delete("/:id", async (req, res) => {
  const satelit = await loadSatelit(req, res);
  if (!satelit) return;
  await pool.query("DELETE FROM sateliti WHERE id = ? AND user_id = ?", [
    satelit.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;
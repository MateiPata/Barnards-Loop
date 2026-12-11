import express from "express";
import cors from "cors";
import satelitiRouter from "./routes/sateliti.js";
import misiuniRouter from "./routes/misiuni.js";
import authRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

// CORS: browserul blochează cererile de pe :5173 către :3001
// dacă serverul nu spune explicit că le permite
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));

// Transformă corpul JSON al cererii în req.body
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Etapa 11: înregistrare, autentificare, utilizatorul curent (publice, cu excepția /auth/me)
app.use("/auth", authRouter);

// Tot ce e sub /sateliti cere un token valid
app.use("/sateliti", requireAuth, satelitiRouter);
// Lista de misiuni e comună tuturor (ca /categorii din PDF), deci rămâne publică
app.use("/misiuni", misiuniRouter);

// Rută necunoscută
app.use((req, res) => {
  res.status(404).json({ error: "Ruta nu există" });
});

// Tratare centralizată a erorilor (Express 5 trimite aici și erorile async)
app.use((err, req, res, next) => {
  // Cheie străină invalidă, de exemplu misiune_id inexistent
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({ error: "Misiunea nu există" });
  }
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: status === 500 ? "Eroare internă" : err.message });
});

export default app;
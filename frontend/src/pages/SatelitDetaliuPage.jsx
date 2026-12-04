import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import SatelitForm from "../components/SatelitForm.jsx";
import {
  deleteSatelit,
  fetchMisiuni,
  fetchSatelit,
  updateSatelit,
} from "../api.js";
import { ETICHETE_ORBITA } from "../constants.js";
import styles from "./SatelitDetaliuPage.module.css";

export default function SatelitDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [satelit, setSatelit] = useState(null);
  const [misiuni, setMisiuni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;

    Promise.all([fetchSatelit(id), fetchMisiuni()])
      .then(([dateSatelit, dateMisiuni]) => {
        if (!ignore) {
          setSatelit(dateSatelit);
          setMisiuni(dateMisiuni);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD
  async function handleSave(modificari) {
    const actualizat = await updateSatelit(satelit.id, modificari);
    setSatelit(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi satelitul „${satelit.nume}”?`)) return;
    try {
      await deleteSatelit(satelit.id);
      navigate("/"); // înapoi la listă după ștergere
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă datele satelitului...
      </p>
    );
  }

  if (error && !satelit) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">
          Satelitul nu a putut fi încărcat: {error}
        </p>
        <Link to="/">Înapoi la listă</Link>
      </section>
    );
  }

  const razaKm = 6371 + (Number(satelit.altitudine) || 550);
  const perioadaMin = (
    (2 * Math.PI * razaKm) /
    ((Number(satelit.viteza) || 7.58) * 60)
  ).toFixed(1);

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>
        &larr; Înapoi la listă
      </Link>

      {editare ? (
        <>
          <h2>Editează satelit (#{satelit.id})</h2>
          <SatelitForm
            misiuni={misiuni}
            initial={satelit}
            onSubmit={handleSave}
            submitLabel="Salvează"
            resetDupaSalvare={false}
            arataStatus
            onCancel={() => setEditare(false)}
          />
        </>
      ) : (
        <>
          <div className={styles.header}>
            {satelit.imagine && (
              <img
                src={satelit.imagine}
                alt={satelit.nume}
                className={styles.thumb}
              />
            )}
            <div>
              <h2
                className={satelit.mentenanta ? styles.done : undefined}
                data-testid="detail-title"
              >
                {satelit.nume}
              </h2>
              <span className={`badge badge-${satelit.orbita}`}>
                {ETICHETE_ORBITA[satelit.orbita] ||
                  satelit.orbita.toUpperCase()}
              </span>
            </div>
          </div>

          <dl className={styles.fields}>
            <dt>ID</dt>
            <dd>{satelit.id}</dd>

            <dt>Status</dt>
            <dd>{satelit.mentenanta ? "Mentenanță" : "Operațional"}</dd>

            <dt>ID NORAD</dt>
            <dd>#{satelit.norad}</dd>

            <dt>Misiune</dt>
            <dd>{satelit.misiune_nume ?? "Fără misiune"}</dd>

            <dt>Model</dt>
            <dd>{satelit.model || "—"}</dd>

            <dt>Operator</dt>
            <dd>{satelit.operator || "—"}</dd>

            <dt>Altitudine</dt>
            <dd>{satelit.altitudine} km</dd>

            <dt>Viteză orbitală</dt>
            <dd>{satelit.viteza ?? 7.58} km/s</dd>

            <dt>Perioadă orbitală</dt>
            <dd>{perioadaMin} min</dd>

            <dt>Înclinație</dt>
            <dd>{satelit.inclinatie ?? 53.0}&deg;</dd>

            <dt>Loc lansare</dt>
            <dd>{satelit.locLansare || "—"}</dd>

            <dt>Ciclu viață (EOL)</dt>
            <dd>
              {satelit.anLansare || "—"} &rarr; {satelit.decommission || "—"}
            </dd>

            <dt>Adăugat la</dt>
            <dd>{new Date(satelit.created_at).toLocaleString("ro-RO")}</dd>
          </dl>

          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}
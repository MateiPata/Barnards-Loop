import { useState } from "react";
import { ORBITE } from "../constants.js";
import styles from "./SatelitForm.module.css";

const NUME_MAX = 100;

const POZE_SATELITI = [
  "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=120&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=120&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=120&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=120&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1581822261290-991b38693d1b?w=120&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1457364887197-9150188c107b?w=120&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=120&auto=format&fit=crop&q=80",
];

function alegePozaRandom() {
  const index = Math.floor(Math.random() * POZE_SATELITI.length);
  return POZE_SATELITI[index];
}

function calculeazaVitezaKepler(altKm) {
  const mu = 398600.4418;
  const r = 6371.0 + (Number(altKm) || 550);
  return Number(Math.sqrt(mu / r).toFixed(2));
}

// Valorile unui formular gol (adăugare). La editare, formularul primește satelitul prin `initial`.
const GOL = {
  nume: "",
  mentenanta: false,
  orbita: "leo",
  misiune_id: null,
  norad: 54900,
  altitudine: 550,
  viteza: 7.58,
  inclinatie: 53.0,
  model: "Starlink-V2 Bus",
  operator: "SpaceX",
  locLansare: "Cape Canaveral SLC-40",
  decommission: 2032,
};

// Folosit și la adăugare (pagina cu lista), și la editare (lista sau pagina de detaliu).
export default function SatelitForm({
  misiuni = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adaugă",
  resetDupaSalvare = true,
  arataStatus = false,
  onCancel,
}) {
  const [nume, setNume] = useState(initial.nume ?? GOL.nume);
  const [mentenanta, setMentenanta] = useState(Boolean(initial.mentenanta));
  const [orbita, setOrbita] = useState(initial.orbita ?? GOL.orbita);
  const [misiuneId, setMisiuneId] = useState(initial.misiune_id ?? null);
  const [norad, setNorad] = useState(String(initial.norad ?? GOL.norad));
  const [altitudine, setAltitudine] = useState(
    String(initial.altitudine ?? GOL.altitudine)
  );
  const [viteza, setViteza] = useState(String(initial.viteza ?? GOL.viteza));
  const [inclinatie, setInclinatie] = useState(
    String(initial.inclinatie ?? GOL.inclinatie)
  );
  const [model, setModel] = useState(initial.model ?? GOL.model);
  const [operator, setOperator] = useState(initial.operator ?? GOL.operator);
  const [locLansare, setLocLansare] = useState(
    initial.locLansare ?? GOL.locLansare
  );
  const [decommission, setDecommission] = useState(
    String(initial.decommission ?? GOL.decommission)
  );

  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function handleAltitudineChange(val) {
    setAltitudine(val);
    if (Number(val) >= 100) {
      setViteza(String(calculeazaVitezaKepler(val)));
    }
  }

  function reseteaza() {
    setNume(GOL.nume);
    setMentenanta(GOL.mentenanta);
    setOrbita(GOL.orbita);
    setMisiuneId(GOL.misiune_id);
    setAltitudine(String(GOL.altitudine));
    setViteza(String(GOL.viteza));
  }

  function valideaza() {
    const n = nume.trim();
    if (n === "") return "Identificatorul satelitului este obligatoriu.";
    if (n.length > NUME_MAX) {
      return `Numele are maximum ${NUME_MAX} de caractere.`;
    }
    const altNum = Number(altitudine);
    if (altitudine === "" || Number.isNaN(altNum) || altNum < 100) {
      return "Altitudinea orbitală trebuie să fie de cel puțin 100 km.";
    }
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    try {
      await onSubmit({
        nume: nume.trim(),
        mentenanta,
        orbita,
        misiune_id: misiuneId,
        norad: Number(norad) || 54900,
        altitudine: Number(altitudine) || 550,
        viteza: Number(viteza) || calculeazaVitezaKepler(altitudine),
        inclinatie: Number(inclinatie) || 53.0,
        model,
        operator: operator.trim() || "SpaceX / ESA",
        locLansare,
        anLansare: Number(initial.anLansare) || 2025,
        decommission: Number(decommission) || 2032,
        imagine: initial.imagine || alegePozaRandom(),
      });
      if (resetDupaSalvare) reseteaza();
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      data-testid="form"
    >
      <label>
        Identificator satelit
        <input
          type="text"
          name="nume"
          value={nume}
          onChange={(e) => setNume(e.target.value)}
          placeholder="Ex: AeroSat-1X"
          maxLength={NUME_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <div className={styles.row}>
        <label>
          Regim orbital
          <select
            name="orbita"
            value={orbita}
            onChange={(e) => setOrbita(e.target.value)}
            data-testid="form-orbita"
          >
            {ORBITE.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Altitudine (km)
          <input
            type="number"
            name="altitudine"
            value={altitudine}
            onChange={(e) => handleAltitudineChange(e.target.value)}
            placeholder="Ex: 550"
            data-testid="form-altitudine"
          />
        </label>
      </div>

      <div className={styles.row}>
        <label>
          ID NORAD
          <input
            type="number"
            name="norad"
            value={norad}
            onChange={(e) => setNorad(e.target.value)}
            placeholder="Ex: 54891"
          />
        </label>

        <label>
          Viteză Orbitală (km/s)
          <input
            type="number"
            step="0.01"
            value={viteza}
            onChange={(e) => setViteza(e.target.value)}
          />
        </label>
      </div>

      <div className={styles.row}>
        <label>
          Tip misiune
          {/* valorile din select sunt text; se convertesc înapoi în număr sau null */}
          <select
            name="misiune_id"
            value={misiuneId ?? ""}
            onChange={(e) =>
              setMisiuneId(e.target.value === "" ? null : Number(e.target.value))
            }
            data-testid="form-misiune_id"
          >
            <option value="">Fără misiune</option>
            {misiuni.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nume}
              </option>
            ))}
          </select>
        </label>

        <label>
          Înclinație (&deg;)
          <input
            type="number"
            step="0.1"
            value={inclinatie}
            onChange={(e) => setInclinatie(e.target.value)}
          />
        </label>
      </div>

      <div className={styles.row}>
        <label>
          Model satelit
          <select value={model} onChange={(e) => setModel(e.target.value)}>
            <option value="Starlink-V2 Bus">Starlink-V2 Bus</option>
            <option value="Galileo-FOC">Galileo-FOC</option>
            <option value="Eurostar-3000">Eurostar-3000</option>
            <option value="CubeSat-6U">CubeSat-6U</option>
          </select>
        </label>

        <label>
          Deținător / Operator
          <input
            type="text"
            value={operator}
            onChange={(e) => setOperator(e.target.value)}
            placeholder="Ex: SpaceX / ESA"
          />
        </label>
      </div>

      <div className={styles.row}>
        <label>
          Locul lansării
          <select
            value={locLansare}
            onChange={(e) => setLocLansare(e.target.value)}
          >
            <option value="Cape Canaveral SLC-40">Cape Canaveral SLC-40</option>
            <option value="Kennedy LC-39A">Kennedy LC-39A</option>
            <option value="Kourou ELA-3">Kourou ELA-3</option>
            <option value="Vandenberg SLC-4E">Vandenberg SLC-4E</option>
          </select>
        </label>

        <label>
          An dezafectare (EOL)
          <input
            type="number"
            value={decommission}
            onChange={(e) => setDecommission(e.target.value)}
          />
        </label>
      </div>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={mentenanta}
            onChange={(e) => setMentenanta(e.target.checked)}
            data-testid="form-mentenanta"
          />
          În mentenanță
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}

      <div className={styles.buttons}>
        <button
          type="submit"
          className="btn"
          disabled={trimite}
          data-testid="form-submit"
        >
          {trimite ? "Se salvează..." : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className={styles.btnCancel} onClick={onCancel}>
            Renunță
          </button>
        )}
      </div>
    </form>
  );
}
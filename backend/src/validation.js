// Validare pe server: datele de la client nu sunt niciodată de încredere.
// Valorile fixe trebuie să fie IDENTICE cu cele din frontend/src/constants.js
export const ORBITE = ["leo", "meo", "geo", "heo", "sso"];
export const MISIUNI = [
  "internet",
  "comunicatii",
  "positioning",
  "observare",
  "weather",
  "stiintific",
  "iot",
  "custom",
];
const NUME_MAX = 100;
const TEXT_MAX = 200;

// Valorile folosite la POST când clientul nu trimite câmpul (aceleași ca în SatelitForm)
const IMPLICITE = {
  mentenanta: false,
  orbita: "leo",
  misiune: "custom",
  norad: 54900,
  altitudine: 550,
  viteza: 7.58,
  inclinatie: 53,
  model: "Necunoscut",
  operator: "Necunoscut",
  locLansare: "Necunoscut",
  anLansare: 2025,
  decommission: 2032,
  imagine:
    "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=120&auto=format&fit=crop&q=80",
};

// Câmpurile numerice: [nume, minim, maxim, doar întregi?]
const NUMERICE = [
  ["norad", 1, 99999999, true],
  ["altitudine", 100, 500000, false],
  ["viteza", 0.1, 20, false],
  ["inclinatie", 0, 180, false],
  ["anLansare", 1957, 2100, true],
  ["decommission", 1957, 2150, true],
];

// Câmpurile text opționale
const TEXTE = ["model", "operator", "locLansare", "imagine"];

// partial = true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaSatelit(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  // nume: obligatoriu la POST, max 100 de caractere
  if (!partial || body.nume !== undefined) {
    if (typeof body.nume !== "string" || body.nume.trim() === "") {
      erori.push("nume este obligatoriu");
    } else if (body.nume.trim().length > NUME_MAX) {
      erori.push(`nume are maximum ${NUME_MAX} de caractere`);
    } else {
      date.nume = body.nume.trim();
    }
  }

  // mentenanta: boolean (starea „gata” a temei)
  if (body.mentenanta !== undefined) {
    if (typeof body.mentenanta !== "boolean") {
      erori.push("mentenanta trebuie să fie true sau false");
    } else {
      date.mentenanta = body.mentenanta;
    }
  } else if (!partial) {
    date.mentenanta = IMPLICITE.mentenanta;
  }

  // orbita și misiune: valori fixe
  verificaValoareFixa(body, "orbita", ORBITE, partial, erori, date);
  verificaValoareFixa(body, "misiune", MISIUNI, partial, erori, date);

  // câmpuri numerice
  for (const [camp, min, max, intreg] of NUMERICE) {
    if (body[camp] !== undefined) {
      const v = body[camp];
      if (typeof v !== "number" || !Number.isFinite(v)) {
        erori.push(`${camp} trebuie să fie un număr`);
      } else if (intreg && !Number.isInteger(v)) {
        erori.push(`${camp} trebuie să fie un număr întreg`);
      } else if (v < min || v > max) {
        erori.push(`${camp} trebuie să fie între ${min} și ${max}`);
      } else {
        date[camp] = v;
      }
    } else if (!partial) {
      date[camp] = IMPLICITE[camp];
    }
  }

  // câmpuri text opționale
  for (const camp of TEXTE) {
    if (body[camp] !== undefined) {
      const v = body[camp];
      if (typeof v !== "string") {
        erori.push(`${camp} trebuie să fie text`);
      } else if (camp !== "imagine" && v.trim().length > TEXT_MAX) {
        erori.push(`${camp} are maximum ${TEXT_MAX} de caractere`);
      } else {
        date[camp] = v.trim() || IMPLICITE[camp];
      }
    } else if (!partial) {
      date[camp] = IMPLICITE[camp];
    }
  }

  return { erori, date };
}

function verificaValoareFixa(body, camp, permise, partial, erori, date) {
  if (!partial || body[camp] !== undefined) {
    const v = body[camp] ?? IMPLICITE[camp];
    if (!permise.includes(v)) {
      erori.push(`${camp} trebuie să fie una din: ${permise.join(", ")}`);
    } else {
      date[camp] = v;
    }
  }
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
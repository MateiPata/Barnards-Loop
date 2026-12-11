// Toate cererile HTTP stau aici; componentele nu apelează fetch direct.
export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001";

// Etapa 11: token-ul JWT se păstrează în localStorage
const TOKEN_KEY = "barnards_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

// AuthProvider înregistrează aici o funcție de ieșire din cont, pentru 401
let onUnauthorized = () => {};
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

// Funcție comună: trimite JSON (cu token, dacă există) și aruncă eroare dacă răspunsul nu este 2xx
async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    // API-ul propriu răspunde cu { error: "..." }
    const body = await res.json().catch(() => ({}));
    // Token expirat sau invalid pe o rută protejată: ieșire din cont
    if (res.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }
  // 204 No Content nu are corp
  return res.status === 204 ? null : res.json();
}

// Etapa 11: autentificare
export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

export function fetchMe() {
  return request("/auth/me");
}

// Sateliți (neschimbate față de Etapa 10; token-ul îl adaugă request())
export function fetchSateliti() {
  return request("/sateliti");
}

export function fetchSatelit(id) {
  return request(`/sateliti/${id}`);
}

export function createSatelit(satelit) {
  return request("/sateliti", {
    method: "POST",
    body: JSON.stringify(satelit),
  });
}

export function updateSatelit(id, changes) {
  return request(`/sateliti/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteSatelit(id) {
  return request(`/sateliti/${id}`, {
    method: "DELETE",
  });
}

// Etapa 10: a doua tabelă (tipurile de misiune), pentru select-ul din formular
export function fetchMisiuni() {
  return request("/misiuni");
}

export async function fetchWorldGeoJSON() {
  const res = await fetch(
    "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson"
  );
  if (!res.ok) {
    throw new Error(`Eroare incarcare harta: ${res.status}`);
  }
  return res.json();
}
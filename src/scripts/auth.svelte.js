const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8080/api';
const USE_MOCK_AUTH = true;

const SESSION_STORAGE_KEY = 'infolearn_auth_session';
const MOCK_USERS_STORAGE_KEY = 'infolearn_mock_users';

/**
 * @typedef {{
 *   id: number,
 *   nume: string,
 *   email: string,
 *   rol: 'ELEV' | 'PROFESOR'
 * }} AuthUser
 */

/**
 * @typedef {{
 *   id: number,
 *   nume: string,
 *   email: string,
 *   parola: string,
 *   rol: 'ELEV' | 'PROFESOR',
 *   activ?: boolean
 * }} StoredMockUser
 */

/** @type {StoredMockUser[]} */
const DEFAULT_MOCK_USERS = [
  {
    id: 1,
    nume: 'Elev Exemplu',
    email: 'elev.elev00@e-uvt.ro',
    parola: 'parola123',
    rol: 'ELEV',
    activ: true
  },
  {
    id: 2,
    nume: 'Profesor Exemplu',
    email: 'profesor.profesor00@e-uvt.ro',
    parola: 'profesor123',
    rol: 'PROFESOR',
    activ: true
  }
];

/**
 * @type {{
 *   user: AuthUser | null,
 *   token: string | null,
 *   isAuthenticated: boolean,
 *   pastreazaConectat: boolean,
 *   initialized: boolean
 * }}
 */
export const authState = $state({
  user: null,
  token: null,
  isAuthenticated: false,
  pastreazaConectat: false,
  initialized: false
});

function isBrowser() {
  return typeof window !== 'undefined';
}

/** @param {number} ms */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** @returns {StoredMockUser[]} */
function getMockUsers() {
  if (!isBrowser()) return [...DEFAULT_MOCK_USERS];

  try {
    const raw = window.localStorage.getItem(MOCK_USERS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(MOCK_USERS_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_USERS));
      return [...DEFAULT_MOCK_USERS];
    }

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const merged = [...parsed];
      for (const defUser of DEFAULT_MOCK_USERS) {
        if (!merged.some((u) => u.email?.toLowerCase() === defUser.email.toLowerCase())) {
          merged.push(defUser);
        }
      }
      return merged;
    }
  } catch {
    // Dacă datele salvate local sunt corupte, revenim la utilizatorii impliciți
  }

  window.localStorage.setItem(MOCK_USERS_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_USERS));
  return [...DEFAULT_MOCK_USERS];
}

/** @param {StoredMockUser[]} users */
function saveMockUsers(users) {
  if (!isBrowser()) return;
  window.localStorage.setItem(MOCK_USERS_STORAGE_KEY, JSON.stringify(users));
}

/**
 * @param {{ user: AuthUser, token: string }} session
 * @param {boolean} pastreazaConectat
 */
function saveSession(session, pastreazaConectat) {
  if (isBrowser()) {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);

    const serialized = JSON.stringify({
      user: session.user,
      token: session.token,
      pastreazaConectat
    });

    if (pastreazaConectat) {
      window.localStorage.setItem(SESSION_STORAGE_KEY, serialized);
    } else {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, serialized);
    }
  }

  authState.user = session.user;
  authState.token = session.token;
  authState.isAuthenticated = true;
  authState.pastreazaConectat = pastreazaConectat;
  authState.initialized = true;
}

function clearSession() {
  if (isBrowser()) {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  }

  authState.user = null;
  authState.token = null;
  authState.isAuthenticated = false;
  authState.pastreazaConectat = false;
  authState.initialized = true;
}

export function initAuth() {
  if (!isBrowser()) return;

  try {
    const localRaw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    const sessionRaw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    const raw = localRaw || sessionRaw;

    if (!raw) {
      clearSession();
      return;
    }

    const parsed = JSON.parse(raw);
    if (parsed?.user && parsed?.token) {
      authState.user = parsed.user;
      authState.token = parsed.token;
      authState.isAuthenticated = true;
      authState.pastreazaConectat = Boolean(localRaw || parsed.pastreazaConectat);
      authState.initialized = true;
      return;
    }
  } catch {
    // Ignorăm o sesiune invalidă și o resetăm
  }

  clearSession();
}

/** @returns {Record<string, string>} */
export function getAuthHeader() {
  return authState.token ? { Authorization: `Bearer ${authState.token}` } : {};
}

/**
 * @param {string} endpoint
 * @param {Record<string, unknown>} payload
 */
async function postAuthEndpoint(endpoint, payload) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader()
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data?.message ||
      data?.error ||
      'A apărut o eroare la comunicarea cu serverul.';
    throw new Error(message);
  }

  return data;
}

/**
 * @param {{ email: string, parola: string, pastreazaConectat?: boolean }} credentials
 * @returns {Promise<{ ok: true, user: AuthUser } | { ok: false, error: string }>}
 */
export async function login({ email, parola, pastreazaConectat = false }) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!USE_MOCK_AUTH) {
    try {
      const data = await postAuthEndpoint('/auth/login', {
        email: normalizedEmail,
        parola,
        pastreazaConectat
      });

      const user = data.user;
      const token = data.token;
      saveSession({ user, token }, pastreazaConectat);
      return { ok: true, user };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Autentificarea a eșuat.'
      };
    }
  }

  await delay(300);

  const users = getMockUsers();
  const matched = users.find(
    (u) => u.email.toLowerCase() === normalizedEmail && u.parola === parola
  );

  if (!matched) {
    return {
      ok: false,
      error: 'Emailul sau parola sunt incorecte.'
    };
  }

  if (matched.activ === false) {
    return {
      ok: false,
      error: 'Acest cont a fost dezactivat de un administrator.'
    };
  }

  /** @type {AuthUser} */
  const user = {
    id: matched.id,
    nume: matched.nume,
    email: matched.email,
    rol: matched.rol
  };

  const token = `mock-jwt-${matched.id}-${Date.now()}`;
  saveSession({ user, token }, pastreazaConectat);
  return { ok: true, user };
}

/**
 * @param {{ nume: string, email: string, parola: string, rol: 'ELEV' | 'PROFESOR' }} payload
 * @returns {Promise<{ ok: true, user: AuthUser } | { ok: false, error: string }>}
 */
export async function register({ nume, email, parola, rol }) {
  const cleanNume = nume.trim();
  const normalizedEmail = email.trim().toLowerCase();
  /** @type {'ELEV' | 'PROFESOR'} */
  const normalizedRole = rol === 'PROFESOR' ? 'PROFESOR' : 'ELEV';

  if (!USE_MOCK_AUTH) {
    try {
      const data = await postAuthEndpoint('/auth/register', {
        nume: cleanNume,
        email: normalizedEmail,
        parola,
        rol: normalizedRole
      });

      const user = data.user;
      const token = data.token;
      saveSession({ user, token }, false);
      return { ok: true, user };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Înregistrarea a eșuat.'
      };
    }
  }

  await delay(350);

  const users = getMockUsers();
  const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);

  if (exists) {
    return {
      ok: false,
      error: 'Există deja un cont înregistrat cu această adresă de email.'
    };
  }

  const nextId = users.reduce((max, u) => Math.max(max, u.id), 0) + 1;

  /** @type {StoredMockUser} */
  const newStoredUser = {
    id: nextId,
    nume: cleanNume,
    email: normalizedEmail,
    parola,
    rol: normalizedRole,
    activ: true
  };

  saveMockUsers([...users, newStoredUser]);

  /** @type {AuthUser} */
  const user = {
    id: newStoredUser.id,
    nume: newStoredUser.nume,
    email: newStoredUser.email,
    rol: newStoredUser.rol
  };

  const token = `mock-jwt-${newStoredUser.id}-${Date.now()}`;
  saveSession({ user, token }, false);
  return { ok: true, user };
}

export async function logout() {
  if (!USE_MOCK_AUTH && authState.token) {
    try {
      await postAuthEndpoint('/auth/logout', {});
    } catch {
      // Continuăm ștergerea sesiunii locale chiar dacă backendul nu răspunde
    }
  }

  clearSession();
}

/**
 * @param {string} method
 * @param {string} endpoint
 * @param {Record<string, unknown> | undefined} payload
 */
async function requestAdminUsersApi(method, endpoint, payload) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader()
    },
    body: payload ? JSON.stringify(payload) : undefined
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || data?.error || 'Operațiunea asupra utilizatorilor a eșuat.');
  }

  return data;
}

/**
 * @typedef {{
 *   id: number,
 *   nume: string,
 *   email: string,
 *   rol: 'ELEV' | 'PROFESOR',
 *   activ: boolean
 * }} AdminUserItem
 */

/** @param {StoredMockUser} u @returns {AdminUserItem} */
function toPublicUser(u) {
  return {
    id: u.id,
    nume: u.nume,
    email: u.email,
    rol: u.rol === 'PROFESOR' ? 'PROFESOR' : 'ELEV',
    activ: u.activ !== false
  };
}

/** @returns {Promise<AdminUserItem[]>} */
export async function listAdminUsers() {
  if (!USE_MOCK_AUTH) {
    return await requestAdminUsersApi('GET', '/admin/utilizatori', undefined);
  }

  return getMockUsers().map(toPublicUser);
}

/**
 * @param {{ nume: string, email: string, parola: string, rol: 'ELEV' | 'PROFESOR' }} payload
 * @returns {Promise<{ ok: true, user: AdminUserItem } | { ok: false, error: string }>}
 */
export async function createAdminUser({ nume, email, parola, rol }) {
  const cleanNume = nume.trim();
  const normalizedEmail = email.trim().toLowerCase();
  /** @type {'ELEV' | 'PROFESOR'} */
  const normalizedRole = rol === 'PROFESOR' ? 'PROFESOR' : 'ELEV';

  if (!USE_MOCK_AUTH) {
    try {
      const created = await requestAdminUsersApi('POST', '/admin/utilizatori', {
        nume: cleanNume,
        email: normalizedEmail,
        parola,
        rol: normalizedRole
      });
      return { ok: true, user: created };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Eroare la adăugare.' };
    }
  }

  const users = getMockUsers();
  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return { ok: false, error: 'Există deja un utilizator cu această adresă de email.' };
  }

  const nextId = users.reduce((max, u) => Math.max(max, u.id), 0) + 1;
  /** @type {StoredMockUser} */
  const created = {
    id: nextId,
    nume: cleanNume,
    email: normalizedEmail,
    parola,
    rol: normalizedRole,
    activ: true
  };

  saveMockUsers([...users, created]);
  return { ok: true, user: toPublicUser(created) };
}

/**
 * @param {number} id
 * @param {{ nume: string, email: string, rol: 'ELEV' | 'PROFESOR', parola?: string, activ?: boolean }} payload
 * @returns {Promise<{ ok: true, user: AdminUserItem } | { ok: false, error: string }>}
 */
export async function updateAdminUser(id, payload) {
  const cleanNume = payload.nume.trim();
  const normalizedEmail = payload.email.trim().toLowerCase();
  /** @type {'ELEV' | 'PROFESOR'} */
  const normalizedRole = payload.rol === 'PROFESOR' ? 'PROFESOR' : 'ELEV';

  if (!USE_MOCK_AUTH) {
    try {
      const updated = await requestAdminUsersApi('PUT', `/admin/utilizatori/${id}`, {
        ...payload,
        nume: cleanNume,
        email: normalizedEmail,
        rol: normalizedRole
      });
      return { ok: true, user: updated };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Eroare la actualizare.' };
    }
  }

  const users = getMockUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return { ok: false, error: 'Utilizatorul nu a fost găsit.' };
  }

  const duplicate = users.some(
    (u) => u.id !== id && u.email.toLowerCase() === normalizedEmail
  );
  if (duplicate) {
    return { ok: false, error: 'Există deja un alt utilizator cu această adresă de email.' };
  }

  const existing = users[index];
  /** @type {StoredMockUser} */
  const updated = {
    ...existing,
    nume: cleanNume,
    email: normalizedEmail,
    rol: normalizedRole,
    parola: payload.parola && payload.parola.length > 0 ? payload.parola : existing.parola,
    activ: payload.activ !== undefined ? payload.activ : existing.activ !== false
  };

  const nextUsers = [...users];
  nextUsers[index] = updated;
  saveMockUsers(nextUsers);

  if (authState.user && authState.user.id === id && authState.token) {
    saveSession(
      {
        user: {
          id: updated.id,
          nume: updated.nume,
          email: updated.email,
          rol: updated.rol
        },
        token: authState.token
      },
      authState.pastreazaConectat
    );
  }

  return { ok: true, user: toPublicUser(updated) };
}

/**
 * @param {number} id
 * @returns {Promise<{ ok: true, user: AdminUserItem } | { ok: false, error: string }>}
 */
export async function toggleAdminUserRole(id) {
  if (!USE_MOCK_AUTH) {
    try {
      const updated = await requestAdminUsersApi('PATCH', `/admin/utilizatori/${id}/rol`, {});
      return { ok: true, user: updated };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Eroare la schimbarea rolului.' };
    }
  }

  const users = getMockUsers();
  const target = users.find((u) => u.id === id);
  if (!target) {
    return { ok: false, error: 'Utilizatorul nu a fost găsit.' };
  }

  const nextRole = target.rol === 'PROFESOR' ? 'ELEV' : 'PROFESOR';
  return updateAdminUser(id, {
    nume: target.nume,
    email: target.email,
    rol: nextRole,
    activ: target.activ !== false
  });
}

/**
 * @param {number} id
 * @returns {Promise<{ ok: true, user: AdminUserItem } | { ok: false, error: string }>}
 */
export async function toggleAdminUserStatus(id) {
  if (!USE_MOCK_AUTH) {
    try {
      const updated = await requestAdminUsersApi('PATCH', `/admin/utilizatori/${id}/status`, {});
      return { ok: true, user: updated };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Eroare la schimbarea statusului.' };
    }
  }

  const users = getMockUsers();
  const target = users.find((u) => u.id === id);
  if (!target) {
    return { ok: false, error: 'Utilizatorul nu a fost găsit.' };
  }

  return updateAdminUser(id, {
    nume: target.nume,
    email: target.email,
    rol: target.rol,
    activ: target.activ === false
  });
}

/**
 * @param {number} id
 * @returns {Promise<{ ok: true } | { ok: false, error: string }>}
 */
export async function deleteAdminUser(id) {
  if (!USE_MOCK_AUTH) {
    try {
      await requestAdminUsersApi('DELETE', `/admin/utilizatori/${id}`, undefined);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Eroare la ștergere.' };
    }
  }

  const users = getMockUsers();
  if (!users.some((u) => u.id === id)) {
    return { ok: false, error: 'Utilizatorul nu a fost găsit.' };
  }

  saveMockUsers(users.filter((u) => u.id !== id));
  return { ok: true };
}

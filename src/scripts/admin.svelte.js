import { getAuthHeader } from './auth.svelte.js';

const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8080/api';
const USE_MOCK_DATA = true;

const EXERCITII_STORAGE_KEY = 'infolearn_admin_exercitii';
const QUIZURI_STORAGE_KEY = 'infolearn_admin_quizuri';

/**
 * @typedef {{
 *   id: number,
 *   clasa: number,
 *   titlu: string
 * }} CapitolItem
 */

/**
 * @typedef {{
 *   id: number,
 *   id_capitol: number,
 *   titlu: string,
 *   dificultate: '' | 'Ușor' | 'Mediu' | 'Greu',
 *   enunt: string,
 *   raspuns_corect: string,
 *   explicatie: string
 * }} ExercitiuItem
 */

/**
 * @typedef {{
 *   id: number,
 *   enunt: string,
 *   varianta_a: string,
 *   varianta_b: string,
 *   varianta_c: string,
 *   varianta_d: string,
 *   raspuns_corect: string,
 *   explicatie: string
 * }} IntrebareQuizItem
 */

/**
 * @typedef {{
 *   id: number,
 *   id_capitol: number,
 *   clasa: number,
 *   titlu: string,
 *   intrebari: IntrebareQuizItem[]
 * }} QuizItem
 */

/** @type {CapitolItem[]} */
export const CAPITOLE_PLATFORMA = [
  { id: 6, clasa: 9, titlu: 'Algoritmi și pseudocod' },
  { id: 7, clasa: 9, titlu: 'Variabile și tipuri de date' },
  { id: 8, clasa: 9, titlu: 'Structuri de control' },
  { id: 9, clasa: 9, titlu: 'Probleme recapitulative' },
  { id: 10, clasa: 10, titlu: 'Tablouri unidimensionale (Vectori)' },
  { id: 11, clasa: 10, titlu: 'Tablouri bidimensionale (Matrice)' },
  { id: 12, clasa: 10, titlu: 'Șiruri de caractere' },
  { id: 13, clasa: 10, titlu: 'Subprograme (Funcții)' },
  { id: 14, clasa: 11, titlu: 'Recursivitate' },
  { id: 15, clasa: 11, titlu: 'Metoda Backtracking' },
  { id: 16, clasa: 11, titlu: 'Grafuri neorientate' },
  { id: 17, clasa: 11, titlu: 'Grafuri orientate și arbori' }
];

/** @type {ExercitiuItem[]} */
const DEFAULT_EXERCITII = CAPITOLE_PLATFORMA.map((cap, idx) =>
  idx === 0
    ? {
        id: 1,
        id_capitol: cap.id,
        titlu: cap.titlu,
        dificultate: 'Ușor',
        enunt:
          'Se citesc două numere întregi a și b. Scrie un algoritm în pseudocod sau C++ care determină și afișează maximul dintre cele două numere.',
        raspuns_corect:
          'int a, b;\ncin >> a >> b;\nif (a > b) cout << a;\nelse cout << b;',
        explicatie:
          'Comparăm cele două valori folosind structura alternativă if - else și afișăm valoarea mai mare.'
      }
    : {
        id: idx + 1,
        id_capitol: cap.id,
        titlu: cap.titlu,
        dificultate: '',
        enunt: '',
        raspuns_corect: '',
        explicatie: ''
      }
);

/** @type {QuizItem[]} */
const DEFAULT_QUIZURI = CAPITOLE_PLATFORMA.map((cap, idx) =>
  idx === 0
    ? {
        id: 1,
        id_capitol: cap.id,
        clasa: cap.clasa,
        titlu: cap.titlu,
        intrebari: [
          {
            id: 1,
            enunt:
              'Care proprietate a unui algoritm garantează că execuția se oprește într-un număr determinat de pași?',
            varianta_a: 'Finitudinea',
            varianta_b: 'Generalitatea',
            varianta_c: 'Claritatea',
            varianta_d: 'Eficiența',
            raspuns_corect: 'Finitudinea',
            explicatie:
              'Finitudinea este proprietatea prin care un algoritm se termină într-un număr finit de pași pentru orice date valide de intrare.'
          },
          {
            id: 2,
            enunt: 'Ce instrucțiune se folosește în pseudocod pentru citirea datelor de intrare?',
            varianta_a: 'scrie',
            varianta_b: 'citește',
            varianta_c: 'atribuie',
            varianta_d: 'repetă',
            raspuns_corect: 'citește',
            explicatie:
              'În pseudocod, preluarea datelor de la tastatură se notează cu «citește», iar afișarea rezultatelor cu «scrie».'
          }
        ]
      }
    : {
        id: idx + 1,
        id_capitol: cap.id,
        clasa: cap.clasa,
        titlu: cap.titlu,
        intrebari: []
      }
);

/**
 * @type {{
 *   capitole: CapitolItem[],
 *   exercitii: ExercitiuItem[],
 *   quizuri: QuizItem[],
 *   initialized: boolean
 * }}
 */
export const adminData = $state({
  capitole: [...CAPITOLE_PLATFORMA],
  exercitii: [],
  quizuri: [],
  initialized: false
});

function isBrowser() {
  return typeof window !== 'undefined';
}

/** @param {ExercitiuItem[]} items */
function saveExercitiiLocal(items) {
  if (!isBrowser()) return;
  window.localStorage.setItem(EXERCITII_STORAGE_KEY, JSON.stringify(items));
}

/** @param {QuizItem[]} items */
function saveQuizuriLocal(items) {
  if (!isBrowser()) return;
  window.localStorage.setItem(QUIZURI_STORAGE_KEY, JSON.stringify(items));
}

/** @param {number} idCapitol */
export function getCapitolById(idCapitol) {
  return (
    adminData.capitole.find((c) => c.id === Number(idCapitol)) || {
      id: Number(idCapitol),
      clasa: 9,
      titlu: 'Capitol necunoscut'
    }
  );
}

/**
 * @param {string} method
 * @param {string} endpoint
 * @param {Record<string, unknown> | undefined} payload
 */
async function requestAdminApi(method, endpoint, payload) {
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
    throw new Error(data?.message || data?.error || 'Eroare la comunicarea cu serverul.');
  }

  return data;
}

export function initAdminData() {
  if (!isBrowser()) {
    adminData.exercitii = structuredClone(DEFAULT_EXERCITII);
    adminData.quizuri = structuredClone(DEFAULT_QUIZURI);
    adminData.initialized = true;
    return;
  }

  try {
    const rawEx = window.localStorage.getItem(EXERCITII_STORAGE_KEY);
    if (rawEx) {
      const parsedEx = JSON.parse(rawEx);
      adminData.exercitii = Array.isArray(parsedEx) ? parsedEx : structuredClone(DEFAULT_EXERCITII);
    } else {
      adminData.exercitii = structuredClone(DEFAULT_EXERCITII);
      saveExercitiiLocal(adminData.exercitii);
    }
  } catch {
    adminData.exercitii = structuredClone(DEFAULT_EXERCITII);
    saveExercitiiLocal(adminData.exercitii);
  }

  try {
    const rawQuiz = window.localStorage.getItem(QUIZURI_STORAGE_KEY);
    if (rawQuiz) {
      const parsedQuiz = JSON.parse(rawQuiz);
      adminData.quizuri = Array.isArray(parsedQuiz)
        ? parsedQuiz
        : structuredClone(DEFAULT_QUIZURI);
    } else {
      adminData.quizuri = structuredClone(DEFAULT_QUIZURI);
      saveQuizuriLocal(adminData.quizuri);
    }
  } catch {
    adminData.quizuri = structuredClone(DEFAULT_QUIZURI);
    saveQuizuriLocal(adminData.quizuri);
  }

  adminData.initialized = true;
}

export async function incarcaDateAdmin() {
  if (!USE_MOCK_DATA) {
    const [exercitii, quizuri] = await Promise.all([
      requestAdminApi('GET', '/admin/exercitii', undefined),
      requestAdminApi('GET', '/admin/quizuri', undefined)
    ]);
    adminData.exercitii = exercitii;
    adminData.quizuri = quizuri;
    adminData.initialized = true;
    return;
  }

  initAdminData();
}

/* ===========================
   OPERATIUNI CRUD EXERCITII
   =========================== */

/**
 * @param {{
 *   id_capitol: number,
 *   titlu: string,
 *   dificultate: '' | 'Ușor' | 'Mediu' | 'Greu',
 *   enunt: string,
 *   raspuns_corect: string,
 *   explicatie: string
 * }} payload
 */
export async function adaugaExercitiu(payload) {
  if (!USE_MOCK_DATA) {
    const created = await requestAdminApi('POST', '/admin/exercitii', payload);
    adminData.exercitii = [...adminData.exercitii, created];
    return created;
  }

  if (!adminData.initialized) initAdminData();

  const nextId = adminData.exercitii.reduce((max, e) => Math.max(max, e.id), 0) + 1;
  /** @type {ExercitiuItem} */
  const nou = {
    id: nextId,
    id_capitol: Number(payload.id_capitol),
    titlu: payload.titlu.trim(),
    dificultate: payload.dificultate || 'Mediu',
    enunt: payload.enunt.trim(),
    raspuns_corect: payload.raspuns_corect.trim(),
    explicatie: payload.explicatie.trim()
  };

  adminData.exercitii = [...adminData.exercitii, nou];
  saveExercitiiLocal(adminData.exercitii);
  return nou;
}

/**
 * @param {number} id
 * @param {{
 *   id_capitol: number,
 *   titlu: string,
 *   dificultate: '' | 'Ușor' | 'Mediu' | 'Greu',
 *   enunt: string,
 *   raspuns_corect: string,
 *   explicatie: string
 * }} payload
 */
export async function editeazaExercitiu(id, payload) {
  if (!USE_MOCK_DATA) {
    const updated = await requestAdminApi('PUT', `/admin/exercitii/${id}`, payload);
    adminData.exercitii = adminData.exercitii.map((e) => (e.id === id ? updated : e));
    return updated;
  }

  if (!adminData.initialized) initAdminData();

  /** @type {ExercitiuItem} */
  const updated = {
    id,
    id_capitol: Number(payload.id_capitol),
    titlu: payload.titlu.trim(),
    dificultate: payload.dificultate,
    enunt: payload.enunt.trim(),
    raspuns_corect: payload.raspuns_corect.trim(),
    explicatie: payload.explicatie.trim()
  };

  adminData.exercitii = adminData.exercitii.map((e) => (e.id === id ? updated : e));
  saveExercitiiLocal(adminData.exercitii);
  return updated;
}

/** @param {number} id */
export async function stergeExercitiu(id) {
  if (!USE_MOCK_DATA) {
    await requestAdminApi('DELETE', `/admin/exercitii/${id}`, undefined);
    adminData.exercitii = adminData.exercitii.filter((e) => e.id !== id);
    return;
  }

  if (!adminData.initialized) initAdminData();

  adminData.exercitii = adminData.exercitii.filter((e) => e.id !== id);
  saveExercitiiLocal(adminData.exercitii);
}

/* ===========================
   OPERATIUNI CRUD QUIZ-URI
   =========================== */

/**
 * @param {{ id_capitol: number, titlu: string }} payload
 */
export async function adaugaQuiz(payload) {
  const capitol = getCapitolById(payload.id_capitol);

  if (!USE_MOCK_DATA) {
    const created = await requestAdminApi('POST', '/admin/quizuri', {
      ...payload,
      clasa: capitol.clasa
    });
    adminData.quizuri = [...adminData.quizuri, created];
    return created;
  }

  if (!adminData.initialized) initAdminData();

  const nextId = adminData.quizuri.reduce((max, q) => Math.max(max, q.id), 0) + 1;
  /** @type {QuizItem} */
  const nou = {
    id: nextId,
    id_capitol: Number(payload.id_capitol),
    clasa: capitol.clasa,
    titlu: payload.titlu.trim(),
    intrebari: []
  };

  adminData.quizuri = [...adminData.quizuri, nou];
  saveQuizuriLocal(adminData.quizuri);
  return nou;
}

/**
 * @param {number} id
 * @param {{ id_capitol: number, titlu: string }} payload
 */
export async function editeazaQuiz(id, payload) {
  const capitol = getCapitolById(payload.id_capitol);

  if (!USE_MOCK_DATA) {
    const updated = await requestAdminApi('PUT', `/admin/quizuri/${id}`, {
      ...payload,
      clasa: capitol.clasa
    });
    adminData.quizuri = adminData.quizuri.map((q) => (q.id === id ? updated : q));
    return updated;
  }

  if (!adminData.initialized) initAdminData();

  adminData.quizuri = adminData.quizuri.map((q) =>
    q.id === id
      ? {
          ...q,
          id_capitol: Number(payload.id_capitol),
          clasa: capitol.clasa,
          titlu: payload.titlu.trim()
        }
      : q
  );
  saveQuizuriLocal(adminData.quizuri);
}

/** @param {number} id */
export async function stergeQuiz(id) {
  if (!USE_MOCK_DATA) {
    await requestAdminApi('DELETE', `/admin/quizuri/${id}`, undefined);
    adminData.quizuri = adminData.quizuri.filter((q) => q.id !== id);
    return;
  }

  if (!adminData.initialized) initAdminData();

  adminData.quizuri = adminData.quizuri.filter((q) => q.id !== id);
  saveQuizuriLocal(adminData.quizuri);
}

/* ==================================
   OPERATIUNI CRUD INTREBARI QUIZ
   ================================== */

/**
 * @param {number} idQuiz
 * @param {{
 *   enunt: string,
 *   varianta_a: string,
 *   varianta_b: string,
 *   varianta_c: string,
 *   varianta_d: string,
 *   raspuns_corect: string,
 *   explicatie: string
 * }} payload
 */
export async function adaugaIntrebareQuiz(idQuiz, payload) {
  if (!USE_MOCK_DATA) {
    const created = await requestAdminApi('POST', `/admin/quizuri/${idQuiz}/intrebari`, payload);
    adminData.quizuri = adminData.quizuri.map((q) =>
      q.id === idQuiz ? { ...q, intrebari: [...q.intrebari, created] } : q
    );
    return created;
  }

  if (!adminData.initialized) initAdminData();

  const target = adminData.quizuri.find((q) => q.id === idQuiz);
  if (!target) return null;

  const nextId = target.intrebari.reduce((max, i) => Math.max(max, i.id), 0) + 1;
  /** @type {IntrebareQuizItem} */
  const noua = {
    id: nextId,
    enunt: payload.enunt.trim(),
    varianta_a: payload.varianta_a.trim(),
    varianta_b: payload.varianta_b.trim(),
    varianta_c: payload.varianta_c.trim(),
    varianta_d: payload.varianta_d.trim(),
    raspuns_corect: payload.raspuns_corect.trim(),
    explicatie: payload.explicatie.trim()
  };

  adminData.quizuri = adminData.quizuri.map((q) =>
    q.id === idQuiz ? { ...q, intrebari: [...q.intrebari, noua] } : q
  );
  saveQuizuriLocal(adminData.quizuri);
  return noua;
}

/**
 * @param {number} idQuiz
 * @param {number} idIntrebare
 * @param {{
 *   enunt: string,
 *   varianta_a: string,
 *   varianta_b: string,
 *   varianta_c: string,
 *   varianta_d: string,
 *   raspuns_corect: string,
 *   explicatie: string
 * }} payload
 */
export async function editeazaIntrebareQuiz(idQuiz, idIntrebare, payload) {
  if (!USE_MOCK_DATA) {
    const updated = await requestAdminApi(
      'PUT',
      `/admin/quizuri/${idQuiz}/intrebari/${idIntrebare}`,
      payload
    );
    adminData.quizuri = adminData.quizuri.map((q) =>
      q.id === idQuiz
        ? {
            ...q,
            intrebari: q.intrebari.map((i) => (i.id === idIntrebare ? updated : i))
          }
        : q
    );
    return updated;
  }

  if (!adminData.initialized) initAdminData();

  /** @type {IntrebareQuizItem} */
  const updated = {
    id: idIntrebare,
    enunt: payload.enunt.trim(),
    varianta_a: payload.varianta_a.trim(),
    varianta_b: payload.varianta_b.trim(),
    varianta_c: payload.varianta_c.trim(),
    varianta_d: payload.varianta_d.trim(),
    raspuns_corect: payload.raspuns_corect.trim(),
    explicatie: payload.explicatie.trim()
  };

  adminData.quizuri = adminData.quizuri.map((q) =>
    q.id === idQuiz
      ? {
          ...q,
          intrebari: q.intrebari.map((i) => (i.id === idIntrebare ? updated : i))
        }
      : q
  );
  saveQuizuriLocal(adminData.quizuri);
  return updated;
}

/**
 * @param {number} idQuiz
 * @param {number} idIntrebare
 */
export async function stergeIntrebareQuiz(idQuiz, idIntrebare) {
  if (!USE_MOCK_DATA) {
    await requestAdminApi('DELETE', `/admin/quizuri/${idQuiz}/intrebari/${idIntrebare}`, undefined);
    adminData.quizuri = adminData.quizuri.map((q) =>
      q.id === idQuiz
        ? { ...q, intrebari: q.intrebari.filter((i) => i.id !== idIntrebare) }
        : q
    );
    return;
  }

  if (!adminData.initialized) initAdminData();

  adminData.quizuri = adminData.quizuri.map((q) =>
    q.id === idQuiz
      ? { ...q, intrebari: q.intrebari.filter((i) => i.id !== idIntrebare) }
      : q
  );
  saveQuizuriLocal(adminData.quizuri);
}

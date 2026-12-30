export const exercitiiClasa11 = [
  {
    id_capitol: 14,
    titlu: 'Suma cifrelor unui număr (recursiv)',
    dificultate: 'Ușor',
    enunt:
      'Scrie o funcție recursivă în C++ cu antetul int sumaCifre(int n) care returnează suma cifrelor unui număr natural n.',
    raspuns_corect: `int sumaCifre(int n) {\n  if (n == 0) return 0;\n  return n % 10 + sumaCifre(n / 10);\n}`,
    explicatie:
      'Cazul de bază este n == 0 (suma este 0). La fiecare pas extragem ultima cifră (n % 10) și o adunăm cu suma cifrelor numărului fără ultima cifră (n / 10).'
  },
  {
    id_capitol: 14,
    titlu: 'CMMDC recursiv (algoritmul lui Euclid)',
    dificultate: 'Mediu',
    enunt:
      'Scrie o funcție recursivă în C++ cu antetul int cmmdc(int a, int b) care calculează cel mai mare divizor comun a două numere naturale a și b.',
    raspuns_corect: `int cmmdc(int a, int b) {\n  if (b == 0) return a;\n  return cmmdc(b, a % b);\n}`,
    explicatie:
      'Folosim algoritmul lui Euclid: cât timp b nu este 0, reducem problema la (b, a % b). Când b devine 0, rezultatul este a.'
  },
  {
    id_capitol: 15,
    titlu: 'Generarea permutărilor',
    dificultate: 'Mediu',
    enunt:
      'Scrie funcția recursivă void bkt(int k) în C++ care generează și afișează toate permutările mulțimii {1, 2, ..., n}. Se consideră vectorul x[] și vectorul de frecvență uz[] declarate global.',
    raspuns_corect: `void bkt(int k) {\n  for (int i = 1; i <= n; i++) {\n    if (!uz[i]) {\n      x[k] = i;\n      uz[i] = 1;\n      if (k == n) {\n        for (int j = 1; j <= n; j++) cout << x[j] << " ";\n        cout << "\\n";\n      } else {\n        bkt(k + 1);\n      }\n      uz[i] = 0;\n    }\n  }\n}`,
    explicatie:
      'La pasul k încercăm fiecare valoare nefolosită i. O marcăm ca utilizată (uz[i] = 1), trecem la pasul k + 1 sau afișăm soluția dacă k == n, apoi o eliberăm (uz[i] = 0) la revenirea din recursivitate.'
  },
  {
    id_capitol: 15,
    titlu: 'Generarea combinărilor C(n, p)',
    dificultate: 'Greu',
    enunt:
      'Scrie funcția void bkt(int k) în C++ care generează toate combinările de n luate câte p (submulțimi strict crescătoare de lungime p din {1, ..., n}). Se consideră x[0] = 0.',
    raspuns_corect: `void bkt(int k) {\n  for (int i = x[k - 1] + 1; i <= n; i++) {\n    x[k] = i;\n    if (k == p) {\n      for (int j = 1; j <= p; j++) cout << x[j] << " ";\n      cout << "\\n";\n    } else {\n      bkt(k + 1);\n    }\n  }\n}`,
    explicatie:
      'Pentru a evita duplicatele, începem bucla de la x[k - 1] + 1. Astfel elementele sunt generate mereu în ordine strict crescătoare.'
  },
  {
    id_capitol: 16,
    titlu: 'Gradul unui vârf din matricea de adiacență',
    dificultate: 'Ușor',
    enunt:
      'Se dă un graf neorientat cu n vârfuri prin matricea de adiacență a[][]. Scrie un fragment de cod C++ care calculează și afișează gradul unui vârf x dat.',
    raspuns_corect: `int grad = 0;\nfor (int j = 1; j <= n; j++) {\n  if (a[x][j] == 1) grad++;\n}\ncout << grad;`,
    explicatie:
      'Gradul unui vârf x este numărul de muchii incidente cu x, adică numărul valorilor de 1 de pe linia x din matricea de adiacență.'
  },
  {
    id_capitol: 16,
    titlu: 'Parcurgerea în adâncime (DFS)',
    dificultate: 'Mediu',
    enunt:
      'Scrie funcția recursivă void dfs(int nod) în C++ pentru parcurgerea în adâncime a unui graf neorientat reprezentat prin matricea de adiacență a[][] și vectorul viz[].',
    raspuns_corect: `void dfs(int nod) {\n  viz[nod] = 1;\n  cout << nod << " ";\n  for (int i = 1; i <= n; i++) {\n    if (a[nod][i] == 1 && !viz[i]) {\n      dfs(i);\n    }\n  }\n}`,
    explicatie:
      'Marcăm nodul curent ca vizitat, îl afișăm, apoi apelăm recursiv dfs(i) pentru fiecare vecin i care nu a fost încă vizitat.'
  },
  {
    id_capitol: 17,
    titlu: 'Gradul interior și exterior într-un digraf',
    dificultate: 'Ușor',
    enunt:
      'Se dă un graf orientat cu n vârfuri prin matricea de adiacență a[][]. Scrie codul C++ care determină gradul exterior (dplus) și gradul interior (dminus) al unui nod x.',
    raspuns_corect: `int dplus = 0, dminus = 0;\nfor (int i = 1; i <= n; i++) {\n  if (a[x][i] == 1) dplus++;\n  if (a[i][x] == 1) dminus++;\n}\ncout << dplus << " " << dminus;`,
    explicatie:
      'Valorile de 1 de pe linia x reprezintă arcele care ies din x (grad exterior), iar valorile de 1 de pe coloana x reprezintă arcele care intră în x (grad interior).'
  },
  {
    id_capitol: 17,
    titlu: 'Afișarea frunzelor unui arbore cu rădăcină',
    dificultate: 'Mediu',
    enunt:
      'Un arbore cu n noduri este memorat prin vectorul de tați t[] (t[i] = tatăl lui i, iar t[rad] = 0). Scrie codul C++ care afișează toate nodurile frunză (nodurile care nu sunt tată pentru niciun alt nod).',
    raspuns_corect: `int areCopii[101] = {0};\nfor (int i = 1; i <= n; i++) {\n  if (t[i] != 0) areCopii[t[i]] = 1;\n}\nfor (int i = 1; i <= n; i++) {\n  if (!areCopii[i]) cout << i << " ";\n}`,
    explicatie:
      'Marcăm în vectorul areCopii[] toate nodurile care apar ca tată în t[]. Nodurile rămase nemarcate nu au descendenți, deci sunt frunze.'
  }
];
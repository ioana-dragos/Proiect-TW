export const lectiiClasa9 = {
  'Algoritmi și pseudocod': {
    titlu: 'Algoritmi și pseudocod',
    teorie: [
      'Un algoritm reprezintă o succesiune finită și bine determinată de pași prin care, pornind de la date de intrare, se obțin date de ieșire.',
      'Proprietățile unui algoritm sunt: finitudinea (se termină într-un număr finit de pași), generalitatea (rezolvă o clasă întreagă de probleme), claritatea (fiecare pas este precis) și corectitudinea.',
      'Pseudocodul este un limbaj apropiat de limbajul natural, folosit pentru a descrie algoritmii înainte de a-i scrie într-un limbaj de programare precum C++.'
    ],
    cod: `citește a, b\ndacă a > b atunci\n    scrie a\naltfel\n    scrie b`
  },
  'Variabile și tipuri de date': {
    titlu: 'Variabile și tipuri de date',
    teorie: [
      'O variabilă este o zonă de memorie identificată printr-un nume, a cărei valoare se poate modifica în timpul execuției programului. O constantă își păstrează valoarea neschimbată.',
      'Principalele tipuri de date în C++ sunt: int (numere întregi), float / double (numere reale), char (un caracter) și bool (valori logice: true sau false).',
      'Operatorii aritmetici de bază sunt +, -, *, / și % (restul împărțirii întregi, foarte util pentru extragerea cifrelor unui număr).'
    ],
    cod: `int n = 123;\nint ultimaCifra = n % 10; // 3\nint faraUltima = n / 10;  // 12`
  },
  'Structuri de control': {
    titlu: 'Structuri de control',
    teorie: [
      'Structura alternativă (if - else) permite executarea unui set de instrucțiuni doar dacă o condiție este adevărată, iar în caz contrar execută o altă ramură.',
      'Structurile repetitive execută un bloc de cod de mai multe ori: while (verifică condiția la început), do ... while (verifică condiția la final, se execută cel puțin o dată) și for (ideală când știm numărul exact de pași).'
    ],
    cod: `int suma = 0;\nfor (int i = 1; i <= n; i++) {\n    suma = suma + i;\n}`
  },
  'Probleme recapitulative': {
    titlu: 'Probleme recapitulative',
    teorie: [
      'Prelucrarea cifrelor unui număr se face prin împărțiri succesive la 10: ultima cifră este n % 10, iar eliminarea ei se face cu n = n / 10, până când n devine 0.',
      'Un număr natural n > 1 este prim dacă are exact doi divizori: 1 și el însuși.',
      'Cel mai mare divizor comun (CMMDC) a două numere se calculează eficient prin algoritmul lui Euclid prin împărțiri repetate.'
    ],
    cod: `while (b != 0) {\n    int r = a % b;\n    a = b;\n    b = r;\n}`
  }
};
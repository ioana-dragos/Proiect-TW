export const lectiiClasa10 = {
  'Tablouri unidimensionale (Vectori)': {
    titlu: 'Tablouri unidimensionale (Vectori)',
    teorie: [
      'Un vector memorează o colecție de elemente de același tip, accesate prin indice (de la 0 la n - 1 sau de la 1 la n).',
      'Dacă vectorul este ordonat crescător, căutarea binară găsește un element în O(log n) pași prin înjumătățirea repetată a intervalului.'
    ],
    cod: `int v[100], n;\nfor (int i = 0; i < n; i++) {\n    cin >> v[i];\n}`
  },
  'Tablouri bidimensionale (Matrice)': {
    titlu: 'Tablouri bidimensionale (Matrice)',
    teorie: [
      'O matrice cu n linii și m coloane se parcurge folosind două structuri repetitive imbricate (i pentru linii, j pentru coloane).',
      'Pentru o matrice pătratică indexată de la 0: diagonala principală are indicii i == j, iar diagonala secundară are i + j == n - 1.'
    ],
    cod: `for (int i = 0; i < n; i++) {\n    cout << a[i][i] << " ";\n}`
  },
  'Șiruri de caractere': {
    titlu: 'Șiruri de caractere',
    teorie: [
      'În C++, un șir de caractere este un vector de tip char care se încheie obligatoriu cu caracterul nul \\0.',
      'Funcții uzuale din <cstring>: strlen(s) pentru lungime, strcpy(d, s) pentru copiere, strcat(d, s) pentru concatenare și strcmp(a, b) pentru comparare.'
    ],
    cod: `char s[101];\ncin.getline(s, 101);\ncout << strlen(s);`
  },
  'Subprograme (Funcții)': {
    titlu: 'Subprograme (Funcții)',
    teorie: [
      'O funcție care returnează o valoare are un tip de retur (ex: int, bool) și folosește instrucțiunea return. Funcțiile fără rezultat folosesc tipul void.',
      'Prin valoare se trimite o copie a variabilei. Prin referință (int &x) modificările din funcție afectează direct variabila originală.'
    ],
    cod: `void dubleaza(int &x) {\n    x = x * 2;\n}`
  }
};
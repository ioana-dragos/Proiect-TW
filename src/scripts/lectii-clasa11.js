export const lectiiClasa11 = {
  'Recursivitate': {
    titlu: 'Recursivitate',
    teorie: [
      'O funcție este recursivă dacă se apelează pe ea însăși. Orice funcție recursivă trebuie să conțină o condiție de oprire (cazul elementar) pentru a preveni apelul infinit.',
      'Exemplu clasic este factorialul unui număr: n! = n * (n - 1)!, cu cazul de bază 0! = 1.'
    ],
    cod: `int fact(int n) {\n    if (n == 0) return 1;\n    return n * fact(n - 1);\n}`
  },
  'Metoda Backtracking': {
    titlu: 'Metoda Backtracking',
    teorie: [
      'Soluția se construiește element cu element într-un vector x[]. La fiecare pas k se verifică condițiile de continuare; dacă nu sunt îndeplinite, algoritmul revine la pasul k - 1.',
      'Aplicații frecvente: generarea permutărilor unei mulțimi, aranjamente, combinări sau produs cartezian.'
    ]
  },
  'Grafuri neorientate': {
    titlu: 'Grafuri neorientate',
    teorie: [
      'Un graf neorientat G = (V, E) are n vârfuri și m muchii. În matricea de adiacență A, A[i][j] = A[j][i] = 1 dacă există muchie între i și j.',
      'Parcurgerile principale sunt DFS (în adâncime, folosind recursivitatea sau o stivă) și BFS (în lățime, folosind o coadă).'
    ]
  },
  'Grafuri orientate și arbori': {
    titlu: 'Grafuri orientate și arbori',
    teorie: [
      'Într-un graf orientat muchiile au sens (se numesc arce), deci matricea de adiacență nu mai este neapărat simetrică.',
      'Un arbore este un graf neorientat conex și aciclic. Orice arbore cu n vârfuri are exact n - 1 muchii.'
    ]
  }
};
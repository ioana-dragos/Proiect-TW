export const quizClasa11 = [
  {
    capitol: 'Recursivitate',
    titlu: 'Quiz: Recursivitate',
    clasa: 11,
    intrebari: [
      {
        enunt: 'Ce element este obligatoriu într-o funcție recursivă pentru a preveni apelul infinit?',
        varianta_a: 'O variabilă globală',
        varianta_b: 'O condiție de oprire (caz de bază)',
        varianta_c: 'O instrucțiune for',
        varianta_d: 'Un parametru transmis prin referință',
        raspuns_corect: 'B',
        explicatie: 'Fără o condiție de oprire (caz elementar), funcția se apelează la nesfârșit și provoacă depășirea stivei (stack overflow).'
      },
      {
        enunt: 'Ce structură de date folosește calculatorul intern pentru a gestiona apelurile recursive?',
        varianta_a: 'Coada (FIFO)',
        varianta_b: 'Stiva (LIFO)',
        varianta_c: 'Arborele binar',
        varianta_d: 'Lista circulară',
        raspuns_corect: 'B',
        explicatie: 'Fiecare apel recursiv se depune pe stiva de execuție (Last In, First Out) și se elimină la terminarea lui.'
      },
      {
        enunt: 'Ce valoare returnează apelul f(4) pentru funcția:\nint f(int n) { if (n <= 1) return 1; return n * f(n - 1); }',
        varianta_a: '10',
        varianta_b: '16',
        varianta_c: '24',
        varianta_d: '12',
        raspuns_corect: 'C',
        explicatie: 'Funcția calculează factorialul: f(4) = 4 * 3 * 2 * 1 = 24.'
      },
      {
        enunt: 'Ce valoare returnează fib(5) dacă fib(0)=0, fib(1)=1 și fib(n)=fib(n-1)+fib(n-2)?',
        varianta_a: '3',
        varianta_b: '5',
        varianta_c: '8',
        varianta_d: '13',
        raspuns_corect: 'B',
        explicatie: 'Termenii sunt: 0, 1, 1, 2, 3, 5. Deci al 5-lea termen (indexat de la 0) este 5.'
      }
    ]
  },
  {
    capitol: 'Metoda Backtracking',
    titlu: 'Quiz: Metoda Backtracking',
    clasa: 11,
    intrebari: [
      {
        enunt: 'Cum se construiește soluția în metoda Backtracking?',
        varianta_a: 'Prin împărțirea problemei în două jumătăți egale',
        varianta_b: 'Element cu element, revenind la pasul anterior când o alegere nu este validă',
        varianta_c: 'Alegând mereu valoarea local optimă',
        varianta_d: 'Sortând mai întâi datele de intrare',
        raspuns_corect: 'B',
        explicatie: 'Backtracking construiește treptat un vector soluție x[] și se întoarce la pasul k-1 dacă nu se respectă condițiile de continuare.'
      },
      {
        enunt: 'Câte permutări are o mulțime cu n = 4 elemente distincte?',
        varianta_a: '8',
        varianta_b: '16',
        varianta_c: '24',
        varianta_d: '12',
        raspuns_corect: 'C',
        explicatie: 'Numărul de permutări ale unei mulțimi cu n elemente este n! = 4! = 24.'
      },
      {
        enunt: 'Care este condiția specifică pentru generarea combinărilor în ordine strict crescătoare?',
        varianta_a: 'x[k] == x[k-1]',
        varianta_b: 'x[k] > x[k-1]',
        varianta_c: 'x[k] < x[k-1]',
        varianta_d: 'x[k] != x[k-1]',
        raspuns_corect: 'B',
        explicatie: 'La combinări ordinea nu contează, așa că impunem elementele strict crescătoare (x[k] > x[k-1]) pentru a evita duplicatele.'
      },
      {
        enunt: 'În implementarea recursivă a metodei Backtracking, ce rol are funcția valid(k)?',
        varianta_a: 'Afișează soluția finală',
        varianta_b: 'Citește datele de intrare',
        varianta_c: 'Verifică dacă valoarea aleasă la pasul k respectă condițiile problemei',
        varianta_d: 'Calculează numărul total de soluții',
        raspuns_corect: 'C',
        explicatie: 'Funcția valid(k) oprește din timp ramurile invalide, făcând algoritmul mai eficient.'
      }
    ]
  },
  {
    capitol: 'Grafuri neorientate',
    titlu: 'Quiz: Grafuri neorientate',
    clasa: 11,
    intrebari: [
      {
        enunt: 'Cum este matricea de adiacență a unui graf neorientat fără bucle?',
        varianta_a: 'Are doar valori de 1 pe diagonala principală',
        varianta_b: 'Este simetrică față de diagonala principală și are 0 pe diagonală',
        varianta_c: 'Are toate elementele egale cu 1',
        varianta_d: 'Nu are nicio simetrie',
        raspuns_corect: 'B',
        explicatie: 'Pentru orice muchie (i, j), avem A[i][j] = A[j][i] = 1, iar lipsa buclelor înseamnă A[i][i] = 0.'
      },
      {
        enunt: 'Ce structură de date stă la baza parcurgerii în lățime (BFS)?',
        varianta_a: 'Stiva',
        varianta_b: 'Coada',
        varianta_c: 'Arborele de căutare',
        varianta_d: 'Vectorul de tați',
        raspuns_corect: 'B',
        explicatie: 'BFS vizitează graful pe niveluri, folosind o coadă (FIFO) pentru a reține nodurile ce urmează a fi explorate.'
      },
      {
        enunt: 'Cum se numește un graf neorientat cu n vârfuri în care între oricare două vârfuri distincte există muchie?',
        varianta_a: 'Graf bipartit',
        varianta_b: 'Graf conex minimal',
        varianta_c: 'Graf complet',
        varianta_d: 'Graf aciclic',
        raspuns_corect: 'C',
        explicatie: 'Un graf complet Kn are toate muchiile posibile, adică n(n-1)/2 muchii.'
      },
      {
        enunt: 'Care este suma gradelor tuturor vârfurilor într-un graf neorientat cu m muchii?',
        varianta_a: 'm',
        varianta_b: '2 * m',
        varianta_c: 'm - 1',
        varianta_d: 'm * m',
        raspuns_corect: 'B',
        explicatie: 'Fiecare muchie unește 2 vârfuri, deci contribuie cu +1 la gradul fiecăruia (suma este 2m).'
      }
    ]
  },
  {
    capitol: 'Grafuri orientate și arbori',
    titlu: 'Quiz: Grafuri orientate și arbori',
    clasa: 11,
    intrebari: [
      {
        enunt: 'Câte muchii are un arbore cu n = 8 vârfuri?',
        varianta_a: '8',
        varianta_b: '7',
        varianta_c: '9',
        varianta_d: '28',
        raspuns_corect: 'B',
        explicatie: 'Orice arbore (graf neorientat conex și aciclic) cu n vârfuri are exact n - 1 muchii. Deci 8 - 1 = 7.'
      },
      {
        enunt: 'Cum se definesc gradele unui nod x într-un graf orientat?',
        varianta_a: 'Un singur grad total, la fel ca la grafuri neorientate',
        varianta_b: 'Grad interior d-(x) și grad exterior d+(x)',
        varianta_c: 'Doar grad minim și maxim',
        varianta_d: 'Nu există noțiunea de grad în digrafuri',
        raspuns_corect: 'B',
        explicatie: 'd-(x) este numărul arcelor care intră în x, iar d+(x) este numărul arcelor care ies din x.'
      },
      {
        enunt: 'Cum se numește un nod cu gradul 1 într-un arbore (diferit de rădăcină, dacă arborele are cel puțin 2 noduri)?',
        varianta_a: 'Rădăcină',
        varianta_b: 'Nod izolat',
        varianta_c: 'Frunză',
        varianta_d: 'Bucle',
        raspuns_corect: 'C',
        explicatie: 'Frunzele (nodurile terminale) ale unui arbore nu au descendenți și au gradul 1.'
      },
      {
        enunt: 'Care proprietate este adevărată pentru orice arbore?',
        varianta_a: 'Conține cel puțin un ciclu',
        varianta_b: 'Între oricare două vârfuri există un lanț elementar unic',
        varianta_c: 'Are întotdeauna cel puțin n muchii',
        varianta_d: 'Matricea de adiacență nu este simetrică',
        raspuns_corect: 'B',
        explicatie: 'Fiind conex și fără cicluri, între oricare două noduri dintr-un arbore există exact un singur lanț elementar.'
      }
    ]
  }
];
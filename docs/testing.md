# Testare

Scopul testării este verificarea funcționalităților principale ale aplicației și identificarea eventualelor erori apărute în timpul utilizării.

## 1. Scenarii de testare

| Nr. | Funcționalitate | Acțiune testată | Rezultat așteptat |
|---|---|---|---|
| 1 | Capitole | Accesarea paginii cu capitole | Capitolele de informatică sunt afișate. |
| 2 | Exerciții | Accesarea paginii de exerciții | Exercițiile nu sunt încă salvate în baza de date. |
| 3 | Quiz-uri | Accesarea paginii de quiz-uri | Quiz-urile disponibile sunt afișate, dar întrebările nu sunt încă salvate în baza de date. |
| 4 | Filtrare | Selectarea unei clase | Sunt afișate quiz-urile corespunzătoare clasei selectate. |
| 5 | Plan de studiu | Adăugarea unei activități | Activitatea este adăugată în listă. |
| 6 | Plan de studiu | Marcarea unei activități ca finalizată | Statusul activității este actualizat. |
| 7 | Plan de studiu | Ștergerea unei activități | Activitatea este eliminată din listă. |

## 2. Date de testare

Pentru testarea aplicației se utilizează:
- Capitole de informatică pentru clasele a IX-a, a X-a și a XI-a.
- Activități de studiu cu diferite termene-limită.

## 4. Rezultatele testării

| Funcționalitate | Rezultat obținut | Observații |
|---|---|---|
| Capitole | Funcțional | Capitolele sunt afișate în pagină. |
| Exerciții |  Neimplementat complet | Exercițiile nu sunt încă salvate în baza de date. |
| Quiz-uri | Funcțional parțial | Este realizată doar afișarea quiz-urilor fără întrebări. |
| Filtrare quiz-uri | Funcțional | Quiz-urile sunt filtrate în funcție de clasa selectată. |
| Plan de studiu | Funcțional | Adăugarea, actualizarea și ștergerea activităților. |

## 5. Erori și limitări identificate

- Exercițiile nu sunt încă salvate în baza de date.
- Quiz-urile nu conțin încă întrebări.
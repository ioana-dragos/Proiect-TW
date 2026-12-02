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
| 8 | Autentificare | Crearea unui cont nou (Înregistrare) | Contul este creat și utilizatorul este autentificat. |
| 9 | Autentificare | Conectarea cu rol de Elev vs. Profesor | Elevul nu vede butonul Administrare; Profesorul are acces la pagina de administrare. |
| 10 | Deconectare | Apăsarea butonului Logout | Sesiunea se încheie și utilizatorul este redirecționat la pagina de autentificare. |
| 11 | Administrare | Adăugarea, editarea și ștergerea unui exercițiu | Modificările se salvează și se reflectă în lista de exerciții. |
| 12 | Administrare | Adăugarea, editarea și ștergerea unui quiz | Quiz-ul și întrebările asociate sunt actualizate în listă. |
| 13 | Administrare | Modificarea rolului unui utilizator | Rolul utilizatorului (Elev / Profesor) este actualizat. |

## 2. Date de testare

Pentru testarea aplicației se utilizează:
- Capitole de informatică pentru clasele a IX-a, a X-a și a XI-a.
- Activități de studiu cu diferite termene-limită.
- Conturi de test cu rol de Elev și Profesor.
- Exerciții și quiz-uri de test asociate capitolelor existente.

## 4. Rezultatele testării

| Funcționalitate | Rezultat obținut | Observații |
|---|---|---|
| Capitole | Funcțional | Capitolele sunt afișate în pagină. |
| Exerciții |  Neimplementat complet | Exercițiile nu sunt încă salvate în baza de date. |
| Quiz-uri | Funcțional parțial | Este realizată doar afișarea quiz-urilor fără întrebări. |
| Filtrare quiz-uri | Funcțional | Quiz-urile sunt filtrate în funcție de clasa selectată. |
| Plan de studiu | Funcțional | Adăugarea, actualizarea și ștergerea activităților. |
| Autentificare și Înregistrare | Funcțional | Conectarea, înregistrarea, separarea rolurilor și deconectarea funcționează. |
| Administrare (Exerciții, Quiz-uri, Utilizatori) | Funcțional | Operațiunile de adăugare, editare și ștergere funcționează pe datele locale. |

## 5. Erori și limitări identificate

- Exercițiile nu sunt încă salvate în baza de date.
- Quiz-urile nu conțin încă întrebări.
- Datele pentru autentificare și panoul de administrare sunt stocate momentan local (`localStorage`), urmând să fie conectate la backend-ul Spring Boot și baza de date.
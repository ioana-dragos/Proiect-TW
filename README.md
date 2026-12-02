# Învățare și evaluare educațională

## 1. Descrierea proiectului

Proiectul constă în realizarea unei aplicații web prin care elevii pot învăța și exersa informatica. Aceștia vor putea rezolva exerciții și quiz-uri pe diferite capitole, își vor putea crea planuri de studiu și își vor putea urmări progresul.

## 2. Problema abordată

Elevii au nevoie de o metodă simplă și organizată pentru a învăța informatica și pentru a-și verifica cunoștințele. Aplicația îi va ajuta să exerseze, să vadă ce au înțeles și ce mai trebuie să învețe. De asemenea, vor primi punctaje și explicații pentru răspunsurile greșite.

## 3. Obiectivele proiectului

- Ajutarea elevilor să învețe și să exerseze informatica.
- Organizarea exercițiilor și quiz-urilor pe capitole.
- Afișarea punctajelor și a explicațiilor pentru răspunsurile greșite.
- Ajutarea elevilor să își organizeze timpul prin planuri de studiu.
- Urmărirea progresului și a rezultatelor obținute.
- Permiterea administratorului să gestioneze exercițiile, quiz-urile și utilizatorii.

## 4. Utilizatorii vizați

Aplicația este destinată elevilor care doresc să învețe informatică și să își verifice cunoștințele.

Vor exista două tipuri de utilizatori:

- **Elev:** poate rezolva exerciții și quiz-uri, poate vedea rezultatele, poate primi explicații, își poate crea un plan de studiu și își poate urmări progresul.
- **Administrator:** poate adăuga, modifica și șterge exerciții și întrebări pentru quiz-uri. De asemenea, poate gestiona conturile utilizatorilor.

## 5. Membrii echipei și responsabilitățile

Echipa proiectului este formată din:

- **Corjuc Maria** – se ocupă de pagina principală cu capitolele de informatică, conectarea backendului la baza de date, calcularea punctajelor și afișarea rezultatelor. De asemenea, pregătește quiz-urile pentru clasa a XI-a.
- **Cinăzan Maria** – se ocupă de paginile de autentificare și înregistrare, pagina de progres și pagina de administrare. De asemenea, pregătește quiz-urile pentru clasa a IX-a.
- **Dragoș Ioana** – se ocupă de crearea bazei de date, pagina planului de studiu și pagina unde se rezolvă exercițiile și quiz-urile. De asemenea, pregătește quiz-urile pentru clasa a X-a.

Toți membrii echipei vor participa la testarea aplicației și la rezolvarea eventualelor probleme.

## 6. Funcționalități implementate și de implementat

### Funcționalități implementate

- Vizualizarea capitolelor de informatică.
- Afișarea exercițiilor asociate capitolelor.
- Filtrarea quiz-urilor în funcție de clasă.
- Rezolvarea quiz-urilor.
- Verificarea răspunsurilor introduse.
- Afișarea punctajului obținut după finalizarea unui quiz.
- Afișarea răspunsurilor corecte și a explicațiilor.
- Salvarea rezultatelor quiz-urilor în baza de date.
- Crearea unui plan de studiu.
- Adăugarea activităților și a termenelor-limită.
- Marcarea activităților ca fiind finalizate.
- Ștergerea activităților din planul de studiu.
- Crearea unui cont și autentificarea în aplicație, cu diferențierea rolurilor (Elev și Profesor).
- Deconectarea din cont (Logout) din orice pagină a aplicației.
- Accesarea panoului de administrare exclusiv de către utilizatorii cu rol de Profesor.
- Adăugarea, modificarea și ștergerea exercițiilor.
- Adăugarea și modificarea întrebărilor pentru quiz-uri.
- Gestionarea răspunsurilor corecte și a explicațiilor.
- Vizualizarea și gestionarea conturilor utilizatorilor.

### Funcționalități de implementat

- Realizarea paginii de progres și urmărirea rezultatelor obținute.
- Vizualizarea istoricului quiz-urilor rezolvate, împreună cu data și punctajul obținut.

### Funcționalități opționale

- Descărcarea rezultatelor elevilor.
- Recomandarea capitolelor care ar trebui recapitulate, în funcție de rezultate.

## 7. Tehnologiile alese

- **HTML și CSS** – pentru realizarea structurii și aspectului paginilor.
- **SvelteKit** – pentru organizarea paginilor și navigarea în aplicație.
- **JavaScript** – pentru funcțiile interactive și comunicarea cu backendul.
- **Java și Spring Boot** – pentru autentificare, gestionarea exercițiilor, calcularea punctajelor și salvarea datelor.
- **PostgreSQL și Supabase** – pentru crearea și gestionarea bazei de date, unde vor fi păstrate conturile utilizatorilor, quiz-urile, rezultatele și planurile de studiu.
- **Git și GitHub** – pentru gestionarea versiunilor și colaborarea în echipă.

## 8. Structura documentației

Documentația proiectului este organizată în folderul docs/:

- [Arhitectura aplicației](docs/architecture.md)
- [Modelul de date](docs/data-model.md)
- [Cerințe](docs/requirements.md)
- [Cazuri de utilizare](docs/use-cases.md)
- [Planul de implementare](docs/implementation-plan.md)
- [Testare](docs/testing.md)

## 9. Instalare și pornire

### Cerințe preliminare

- Node.js
- npm

### Pornirea aplicației

- Se descarcă proiectul de pe GitHub.
- Se deschide terminalul în folderul proiectului.
- În terminal se rulează comanda npm install pentru instalarea dependențelor.
- După instalare, se pornește aplicația folosind comanda npm run dev.
- Aplicația se deschide în browser accesând http://localhost:5173.


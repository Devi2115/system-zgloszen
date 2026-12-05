# System zgłoszeń IT

## Co zostało zrealizowane w projekcie:
- Serwer HTTP na porcie 3000 (127.0.0.1:3000) obsługujący trasy GET /, GET /dodaj, GET /style.css, POST /zapisz, GET /zgloszenia oraz błąd 404 dla nieznanych adresów.
- Walidacja danych po stronie serwera (usuwanie zbędnych spacji przez .trim() i zwracanie kodu 400 z komunikatem Uzupełnij wszystkie pola. w razie braków).
- Asynchroniczny zapis zgłoszeń (fs.appendFile) i odczyt (fs.readFile) z obsługą braku pliku (ENOENT -> Brak zgłoszeń.) oraz gotowe 3 przykładowe wpisy w zgloszenia.txt.
- Utworzona podstrona /pomoc (pomoc.html) z instrukcją zgłaszania problemów i dodany link do niej w menu.

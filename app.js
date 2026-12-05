const http = require("http");
const fs = require("fs");

function odpowiedz(res, kod, typ, tresc) {
  res.writeHead(kod, {
    "Content-Type": typ + "; charset=utf-8"
  });
  res.end(tresc);
}

function wyslijPlik(res, nazwa, typ) {
  fs.readFile(nazwa, "utf8", (blad, dane) => {
    if (blad) {
      odpowiedz(res, 500, "text/plain", "Nie można odczytać pliku.");
      return;
    }
    odpowiedz(res, 200, typ, dane);
  });
}

const serwer = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    wyslijPlik(res, "index.html", "text/html");
    return;
  }

  if (req.method === "GET" && req.url === "/dodaj") {
    wyslijPlik(res, "formularz.html", "text/html");
    return;
  }

  if (req.method === "GET" && req.url === "/pomoc") {
    wyslijPlik(res, "pomoc.html", "text/html");
    return;
  }

  if (req.method === "GET" && req.url === "/style.css") {
    wyslijPlik(res, "style.css", "text/css");
    return;
  }

  if (req.method === "POST" && req.url === "/zapisz") {
    req.setEncoding("utf8");
    let dane = "";

    req.on("data", fragment => {
      dane += fragment;
    });

    req.on("end", () => {
      const pola = new URLSearchParams(dane);
      const nick = (pola.get("nick") || "").trim();
      const kategoria = pola.get("kategoria");
      const priorytet = pola.get("priorytet");
      const opis = (pola.get("opis") || "").trim();
      const sala = (pola.get("sala") || "").trim();

      if (!nick || !kategoria || !priorytet || !opis || !sala) {
        odpowiedz(res, 400, "text/plain", "Uzupełnij wszystkie pola.");
        return;
      }

      const tekst = `${nick} | ${kategoria} | ${priorytet} | ${opis} | Sala: ${sala}\n`;

      fs.appendFile("zgloszenia.txt", tekst, "utf8", blad => {
        if (blad) {
          odpowiedz(res, 500, "text/plain", "Błąd zapisu zgłoszenia.");
          return;
        }
        odpowiedz(res, 201, "text/plain", "Zapisano zgłoszenie.");
      });
    });

    return;
  }

  if (req.method === "GET" && req.url === "/zgloszenia") {
    fs.readFile("zgloszenia.txt", "utf8", (blad, dane) => {
      if (blad && blad.code === "ENOENT") {
        odpowiedz(res, 200, "text/plain", "Brak zgłoszeń.");
        return;
      }
      if (blad) {
        odpowiedz(res, 500, "text/plain", "Błąd odczytu zgłoszeń.");
        return;
      }
      odpowiedz(res, 200, "text/plain", dane);
    });
    return;
  }

  odpowiedz(res, 404, "text/plain", "Nie znaleziono strony.");
});

serwer.listen(3000, "127.0.0.1", () => {
  console.log("http://127.0.0.1:3000");
});

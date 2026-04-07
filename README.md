# 🚀 Stripe to Invoice Data Pipeline (Automation)

Profesjonalny system automatyzacji procesów biznesowych (BPA), który integruje bramkę płatności **Stripe** z zewnętrznymi systemami za pomocą platformy **Make.com** i autorskiego skryptu **JavaScript**.

---

## 📌 O Projekcie

Projekt rozwiązuje problem surowych danych przesyłanych przez Stripe (np. kwoty w groszach, format Unix Timestamp), które wymagają precyzyjnej transformacji przed wysłaniem do systemu ERP lub fakturującego.

### Kluczowe funkcjonalności:

- **Normalizacja danych:** Automatyczne przeliczanie groszy na PLN i formatowanie daty na standard `DD-MM-YYYY`.
- **Odporność na błędy:** Implementacja wartości domyślnych (*fallback values*) zapobiegająca zatrzymaniu procesu w przypadku braku danych.
- **Optymalizacja:** Wykorzystanie jednego modułu JS do kompleksowej obróbki danych wejściowych.

---

## ⚙️ Architektura Rozwiązania

Proces składa się z trzech etapów:

```
Odbiór (Webhook) ──► Transformacja (Custom JS) ──► Wysyłka (HTTP POST)
```

![Schemat Scenariusza](scenariusz.png)
*Powyżej: Widok całego scenariusza w Make.com z poprawnie połączonymi modułami.*

---

## 💻 Implementacja JavaScript (Logic)

Zastosowałam niestandardowe podejście do parsowania danych wejściowych (String Split), aby zapewnić maksymalną stabilność przesyłu informacji przy ograniczeniach interfejsu platformy.

```javascript
// Rozdzielanie danych i formatowanie logiki biznesowej
const rawData = input.split(";");
const amountFromStripe = parseFloat(rawData[1]) || 0;
const finalAmount = (amountFromStripe / 100).toFixed(2); // Konwersja na walutę

const dateObj = new Date(parseInt(rawData[4]) * 1000);
const finalDate = `${String(dateObj.getUTCDate()).padStart(2, "0")}-${String(dateObj.getUTCMonth() + 1).padStart(2, "0")}-${dateObj.getUTCFullYear()}`;

return {
    transaction_id: rawData[0],
    amount: finalAmount,
    currency: (rawData[2] || "PLN").toUpperCase(),
    customerEmail: rawData[3] || "no-email@example.com",
    date: finalDate
};
```

---

## 📈 Dowód Działania (Output)

Poniżej widoczny jest poprawnie sformatowany obiekt JSON, gotowy do przyjęcia przez dowolne API księgowe. Dane testowe `5000` (groszy) zostały przeliczone na czytelny format `50.00`.

![Output JSON](output.png)
*Powyżej: Potwierdzenie poprawnego sformatowania kwoty, waluty oraz daty w module HTTP.*

---

## 🛡️ Zarządzanie Błędami & Maintenance

Scenariusz został zabezpieczony przed awariami poprzez:

- **Incomplete Executions:** Przechowywanie danych w kolejce w przypadku błędu serwera docelowego (Retry logic).
- **Defensive Coding:** Skrypt JS nie generuje błędów krytycznych dzięki zastosowaniu operatorów logicznych i wartości domyślnych.
- **Data Filters:** Weryfikacja obecności kluczowych pól przed uruchomieniem modułu transformacji.

---

## 📩 Kontakt

**[Tetiana Hontarenko]**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-blue?logo=linkedin)](https://www.linkedin.com/in/tetiana-hontarenko/)
[![Email](https://img.shields.io/badge/Email-D14836?logo=gmail&logoColor=white)](mailto:tanya.gontarenko@gmail.com)

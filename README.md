# Projekt: Stripe-to-Invoice Automation Pipeline

## Cel projektu
Stworzenie stabilnego i skalowalnego rurociągu automatyzacji płatności, który przekształca surowe dane z Webhooków Stripe na ustrukturyzowane informacje gotowe do przetworzenia przez systemy księgowe.

## Wykorzystany stos technologiczny
* **Make.com:** Jako główny silnik orchestracji procesów.
* **JavaScript:** Do zaawansowanego mapowania payloadów i transformacji danych.
* **REST API & Webhooks:** Do asynchronicznej komunikacji między systemami.
* **Git & Cursor:** Do wersjonowania logiki biznesowej i "Automation-as-Code".

## Workflow (Opis techniczny)
1. **Trigger:** Odbiór danych poprzez `Custom Webhook` (zdarzenie `charge.succeeded`).
2. **Transformacja danych:** Użycie niestandardowego skryptu JavaScript do:
    - Normalizacji walut (wielkie litery).
    - Przeliczenia wartości typu `Integer` (grosze) na format dziesiętny.
    - Konwersji `Unix Timestamp` na czytelny format daty (`DD-MM-YYYY`).
3. **Action:** Integracja z zewnętrznym API systemu fakturującego.
4. **Resilience (Troubleshooting):** Implementacja dyrektywy `Error Handler (Break)` z 3-krotnym systemem prób ponownych (retry policy) w przypadku timeoutów API.

## Co udowadnia ten projekt?
* **Praktyczną znajomość No-Code:** Rozumienie działania Webhooków i metod HTTP.
* **Zmysł biznesowy:** Implementacja obsługi błędów minimalizuje przestoje w procesie sprzedaży.
* **Umiejętności techniczne:** Swoboda w łączeniu środowiska GUI (Make) z kodem (JS) oraz dbałość o czystość procesu poprzez wersjonowanie w Git.

---

## Przykładowa logika (JavaScript)
W ramach projektu przygotowałam skrypt zapewniający poprawną transformację danych przychodzących:

```javascript
// Transformacja payloadu Stripe
const amount = input.amount / 100;
const date = new Date(input.created * 1000).toLocaleDateString('pl-PL');

return {
    invoiceAmount: amount.toFixed(2),
    currency: input.currency.toUpperCase(),
    email: input.receipt_email,
    invoiceDate: date
};
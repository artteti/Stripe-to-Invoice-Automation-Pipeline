// 1. Rozdzielamy paczkę danych po średnikach
const rawData = input.split(";");

// 2. Przypisujemy wartości (pamiętaj o kolejności!)
const id = rawData[0];
const amountFromStripe = parseFloat(rawData[1]) || 0;
const currencyFromStripe = (rawData[2] || "PLN").toUpperCase();
const emailFromStripe = rawData[3] || "no-email@example.com";
const timestamp = parseInt(rawData[4]) || Math.floor(Date.now() / 1000);

// 3. Twoja logika biznesowa (formatowanie)
const finalAmount = (amountFromStripe / 100).toFixed(2);

const dateObj = new Date(timestamp * 1000);
const day = String(dateObj.getUTCDate()).padStart(2, "0");
const month = String(dateObj.getUTCMonth() + 1).padStart(2, "0");
const year = dateObj.getUTCFullYear();
const finalDate = `${day}-${month}-${year}`;

// 4. Wynik, który trafi do modułu HTTP
return {
    transaction_id: id,
    amount: finalAmount,
    currency: currencyFromStripe,
    customerEmail: emailFromStripe,
    date: finalDate
};
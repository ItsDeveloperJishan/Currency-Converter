document.querySelector(".btn").addEventListener("click", () => {
  const fval = document.querySelector("#from-currency").value;
  const tval = document.querySelector("#to-currency").value;
  const userval = document.querySelector("#amount-input").value;

  let val = userval;
  const fromCurrency = fval;
  const toCurrency = tval;

  async function fetchExchangeRate() {
    try {
      const base = fromCurrency.toLowerCase();
      const target = toCurrency.toLowerCase();

      const response = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${base}.json`,);

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      const exchangeRate = data[base][target];

      return exchangeRate;
    } catch (error) {console.error("Failed to fetch exchange rate:", error);}
  }

  (async () => {
    let finalval = await fetchExchangeRate();

    document.querySelector(".crc").innerHTML = Math.floor(finalval * userval);
  })();
});

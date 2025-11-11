document.getElementById('getPriceBtn').addEventListener('click', async () => {
  const cryptoName = document.getElementById('cryptoName').value.toLowerCase();
  const resultDiv = document.getElementById('result');

  if (!cryptoName) {
    resultDiv.innerHTML = "<p class='text-red-400'>⚠️ Please enter a cryptocurrency name!</p>";
    return;
  }

  try {
    const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${cryptoName}&vs_currencies=usd`);
    const data = await response.json();

    if (!data[cryptoName]) {
      resultDiv.innerHTML = `<p class='text-yellow-400'>❌ '${cryptoName}' not found!</p>`;
      return;
    }

    const price = data[cryptoName].usd;
    resultDiv.innerHTML = `<p>💸 1 ${cryptoName.toUpperCase()} = <span class="text-green-400 font-bold">$${price}</span></p>`;
  } catch (error) {
    resultDiv.innerHTML = "<p class='text-red-400'>Error fetching data. Try again later.</p>";
  }
});

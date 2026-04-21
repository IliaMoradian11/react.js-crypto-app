const BASE_URL = "";
const API_KEY = "";

function getCoinsList() {
  return "/constants/CoinsList.json";
}

async function searchCoin(name) {
  const res = search(name);
  return res;
}

async function search(name) {
  const res = await fetch("/constants/CoinsList.json");
  const json = await res.json();
  return json.filter(
    (coin) =>
      coin.name.toLowerCase().includes(name.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(name.toLowerCase()),
  );
}

export { getCoinsList, searchCoin };

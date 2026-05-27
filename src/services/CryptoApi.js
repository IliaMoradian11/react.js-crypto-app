const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

function getCoinsList(page, vs_currency) {
  return `${BASE_URL}/coins/markets?vs_currency=${vs_currency}&order=market_cap_desc&per_page=20&page=${page}&x_cg_demo_api_key=${API_KEY}`;
}

function searchCoin(name) {
  return `${BASE_URL}/search?query=${name}&x_cg_demo_api_key=${API_KEY}`;
}

function getChart(id, vs_currency) {
  return `${BASE_URL}/coins/${id}/market_chart?vs_currency=${vs_currency}&days=7&x_cg_demo_api_key=${API_KEY}`;
}

export { getCoinsList, searchCoin, getChart };

import { useEffect, useState } from "react";

import Search from "../modules/Search";
import TableCoin from "../modules/TableCoin";
import Pagination from "../modules/Pagination";
import Chart from "../modules/Chart";

import { getCoinsList } from "../../services/CryptoApi";

function HomePage() {
  const [chart, setChart] = useState(null);
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [symbol, setSymbol] = useState("$");
  const [currency, setCurrency] = useState("usd");
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function fetchDatas() {
      try {
        const res = await fetch(getCoinsList());
        const json = await res.json();
        setCoins(json);
        setIsLoading(false);
      } catch (error) {
        alert(error.message);
      }
    }
    fetchDatas();
  }, []);
  useEffect(() => {
    function setVsCurrency() {
      let vsCurrency;
      switch (currency) {
        case "usd":
          vsCurrency = "$";
          break;
        case "eur":
          vsCurrency = "€";
          break;
        case "jpy":
          vsCurrency = "¥";
          break;
      }
      setSymbol(vsCurrency);
    }
    setVsCurrency();
  }, [currency]);

  return (
    <>
      <Search currency={currency} setCurrency={setCurrency} />
      <TableCoin
        isLoading={isLoading}
        coins={coins}
        setChart={setChart}
        symbol={symbol}
      />
      <Pagination page={page} setPage={setPage} />
      {!!chart && <Chart chart={chart} setChart={setChart} />}
    </>
  );
}

export default HomePage;

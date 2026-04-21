import { useEffect, useState } from "react";

import { RotatingLines } from "react-loader-spinner";

import { getCoinsList } from "../../services/CryptoApi";

import TableRow from "./TableRow";
import Pagination from "./Pagination";

import styles from "./TableCoin.module.css";
import Search from "./Search";

function TableCoin() {
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [currency, setCurrency] = useState("usd");
  const [symbol, setSymbol] = useState("$");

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
      <div className={styles.container}>
        {isLoading ? (
          <RotatingLines
            strokeWidth={4}
            strokeColor="#3874ff"
            width={100}
            height={100}
            wrapperClass={styles.loader}
          />
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Coin</th>
                <th>Name</th>
                <th>Price</th>
                <th>24h</th>
                <th>Total Volume</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin) => (
                <TableRow key={coin.id} coin={coin} symbol={symbol} />
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Pagination page={page} setPage={setPage} />
    </>
  );
}

export default TableCoin;

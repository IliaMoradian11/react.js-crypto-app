import { useEffect, useState } from "react";

import { RotatingLines } from "react-loader-spinner";

import { getCoinsList } from "../../services/CryptoApi";

import TableRow from "./TableRow";
import Pagination from "./Pagination";

import styles from "./TableCoin.module.css";

function TableCoin() {
  const [coins, setCoins] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function fetchDatas() {
      const res = await fetch(getCoinsList());
      const json = await res.json();
      setTimeout(() => {
        setCoins(json);
        setIsLoading(false);
      }, 1000);
    }
    fetchDatas();
  }, []);

  return (
    <>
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
                <TableRow key={coin.id} coin={coin} />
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

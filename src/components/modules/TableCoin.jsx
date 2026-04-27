import { RotatingLines } from "react-loader-spinner";

import TableRow from "./TableRow";

import styles from "./TableCoin.module.css";

function TableCoin({ isLoading, coins, symbol, setChart }) {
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
                <TableRow
                  key={coin.id}
                  coin={coin}
                  symbol={symbol}
                  setChart={setChart}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default TableCoin;

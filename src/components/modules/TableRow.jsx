import chartDown from "../../assets/chart-down.svg";
import chartUp from "../../assets/chart-up.svg";

import styles from "./TableRow.module.css";

function TableRow({
  coin: {
    symbol,
    name,
    current_price: price,
    price_change_percentage_24h: priceChange,
    total_volume,
  },
  symbol: vsCurrency,
  setChart,
}) {
  function showHandler() {
    setChart(true);
  }

  return (
    <tr>
      <td>
        <div className={styles.symbol} onClick={showHandler}>
          <img
            src={`https://public-assets.ramzinex.com/public/currencies/logo/${symbol}.png`}
            alt=""
          />
          <span>{symbol.toUpperCase()}</span>
        </div>
      </td>
      <td>{name}</td>
      <td>
        <span className={styles.vsCurrency}>{vsCurrency}</span>
        {price.toLocaleString()}
      </td>
      <td
        className={`${priceChange > 0 ? styles.success : styles.error} ${styles.afterPercent}`}
      >
        {priceChange}
      </td>
      <td className={styles.beforeDollar}>{total_volume.toLocaleString()}</td>
      <td className={styles.chartStatus}>
        {priceChange > 0 ? (
          <img src={chartUp} alt="chart-up" />
        ) : (
          <img src={chartDown} alt="chart-down" />
        )}
      </td>
    </tr>
  );
}

export default TableRow;

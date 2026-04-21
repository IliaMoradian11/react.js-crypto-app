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
}) {
  return (
    <tr>
      <td>
        <div className={styles.symbol}>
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
      <td className={styles.chartStatus}>{priceChange > 0 ? "📈" : "📉"}</td>
    </tr>
  );
}

export default TableRow;

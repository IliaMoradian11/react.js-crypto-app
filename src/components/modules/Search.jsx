import { useState } from "react";

import styles from "./Search.module.css";

function Search({ currency, setCurrency }) {
  const [text, setText] = useState("");

  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="Search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={styles.nameInput}
      />
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className={styles.selectCurrency}
      >
        <option value="usd">$ USD</option>
        <option value="eur">€ EUR</option>
        <option value="jpy">¥ JPY</option>
      </select>
    </div>
  );
}

export default Search;

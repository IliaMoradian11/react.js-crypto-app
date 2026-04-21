import { useEffect, useState } from "react";

import { searchCoin } from "../../services/CryptoApi";

import styles from "./Search.module.css";
import {
  RotatingLines,
  RotatingSquare,
  RotatingTriangles,
} from "react-loader-spinner";

function Search({ currency, setCurrency }) {
  const [text, setText] = useState("");
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [show, setShow] = useState(false);

  useEffect(() => {
    async function search() {
      setCoins([]);
      if (!text) {
        setShow(false);
        setIsLoading(false);
        return;
      }
      setShow(true);
      setIsLoading(true);
      const res = await searchCoin(text);
      setTimeout(() => {
        setCoins(res);
        setIsLoading(false);
      }, 1000);
    }
    search();
  }, [text]);

  return (
    <div className={styles.container}>
      <div className={styles.inputParent}>
        <input
          type="text"
          placeholder="Search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={styles.nameInput}
        />
        {show && (
          <div className={styles.showSearched}>
            {isLoading && (
              <RotatingLines
                strokeWidth={3}
                strokeColor="#3874ff"
                width={60}
                height={60}
                wrapperClass={styles.loader}
              />
            )}
            <div>
              {coins.map((coin) => (
                <div key={coin.id}>
                  <img
                    src={`https://public-assets.ramzinex.com/public/currencies/logo/${coin.symbol}.png`}
                    alt={coin.id}
                  />
                  <p>{coin.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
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

import { useEffect, useState } from "react";

import { LineWave } from "react-loader-spinner";

import { getCoinsList } from "../../services/CryptoApi";

function TableCoin() {
  const [coins, setCoins] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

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
    <div>
      {isLoading ? (
        <LineWave />
      ) : (
        <table>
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
              <tr key={coin.id}>
                <td>
                  <img
                    src={`https://public-assets.ramzinex.com/public/currencies/logo/${coin.symbol}.png`}
                    alt=""
                  />
                  {coin.symbol}
                </td>
                <td>{coin.name}</td>
                <td>{coin.current_price.toLocaleString()}</td>
                <td>{coin.price_change_percentage_24h}</td>
                <td>{coin.total_volume}</td>
                <td></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TableCoin;

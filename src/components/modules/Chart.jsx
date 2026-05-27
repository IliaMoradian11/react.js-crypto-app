import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import { getChart } from "../../services/CryptoApi";
import convertData from "../../helpers/convertData";

import styles from "./Chart.module.css";

function Chart({ chart: { id, image, name }, setChart, vsCurrency }) {
  const [data, setData] = useState(null);
  const [type, setType] = useState("Market Caps");

  useEffect(() => {
    async function getData() {
      try {
        const res = await fetch(getChart(id, vsCurrency));
        const json = await res.json();
        setData(json);
      } catch (e) {
        alert(e.message);
      }
    }
    getData();
  }, [vsCurrency, id]);

  function changeTypeHandler(e) {
    setType(e.target.value);
  }

  return (
    <div className={styles.container}>
      {!!data && (
        <>
          <button
            type="button"
            onClick={() => setChart(null)}
            className={styles.cross}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className=""
            >
              <path
                fill="currentColor"
                d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z"
              />
            </svg>
          </button>
          <div className={styles.chart}>
            <div className={styles.coinDetails}>
              <img src={image} alt={name} />
              <h3>{name}</h3>
            </div>
            <Graph data={data} type={type} />
            <div className={styles.buttons}>
              <button
                value="Market Caps"
                onClick={changeTypeHandler}
                className={type === "Market Caps" ? styles.active : null}
              >
                Market Caps
              </button>
              <button
                value="Prices"
                onClick={changeTypeHandler}
                className={type === "Prices" ? styles.active : null}
              >
                Prices
              </button>
              <button
                value="Total Volumes"
                onClick={changeTypeHandler}
                className={type === "Total Volumes" ? styles.active : null}
              >
                Total Volumes
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Chart;

function Graph({ data, type }) {
  return (
    <div className={styles.graph}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart width={400} height={400} data={convertData(data, type)}>
          <Line
            type="monotone"
            dataKey={type}
            stroke="#3874ff"
            strokeWidth="2px"
          />
          <CartesianGrid stroke="#404042" />
          <YAxis dataKey={type} domain={["auto", "auto"]} />
          <XAxis dataKey="date" hide />
          <Legend />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

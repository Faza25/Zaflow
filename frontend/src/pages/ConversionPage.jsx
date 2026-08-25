import { useEffect, useState } from "react";
import { ArrowRightLeft } from "lucide-react";
import { apiRequest } from "../services/api";
import { formatMoney } from "../utils/formatters";
import { PanelTitle } from "../components/Common";

export default function ConversionPage({ token }) {
  const [rates, setRates] = useState({ USD: 1, IDR: 16300 }),
    [amount, setAmount] = useState(100),
    [from, setFrom] = useState("USD"),
    [to, setTo] = useState("IDR");
  useEffect(() => {
    apiRequest("/rates", {}, token)
      .then((data) => setRates(data.rates))
      .catch(() => {});
  }, [token]);
  const result = (amount * (rates[to] || 1)) / (rates[from] || 1);
  return (
    <main className="page narrow">
      <div className="page-top">
        <div>
          <h1>Konversi mata uang</h1>
          <p>Hitung nilai pendapatanmu dalam mata uang lain.</p>
        </div>
      </div>
      <div className="converter">
        <div className="converter-title">
          <span>
            <ArrowRightLeft />
          </span>
          <div>
            <h3>Kalkulator kurs</h3>
            <p>Kurs referensi terbaru dengan fallback lokal.</p>
          </div>
        </div>
        <label>
          Jumlah
          <input
            type="number"
            min="0"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>
        <div className="currency-fields">
          <label>
            Dari
            <select
              value={from}
              onChange={(event) => setFrom(event.target.value)}
            >
              {Object.keys(rates).map((currency) => (
                <option key={currency}>{currency}</option>
              ))}
            </select>
          </label>
          <button
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
          >
            <ArrowRightLeft />
          </button>
          <label>
            Ke
            <select value={to} onChange={(event) => setTo(event.target.value)}>
              {Object.keys(rates).map((currency) => (
                <option key={currency}>{currency}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="conversion-result">
          <span>Hasil konversi</span>
          <strong>{formatMoney(result, to)}</strong>
          <small>
            1 {from} ={" "}
            {((rates[to] || 1) / (rates[from] || 1)).toLocaleString("id-ID", {
              maximumFractionDigits: 4,
            })}{" "}
            {to}
          </small>
        </div>
      </div>
      <div className="panel rates">
        <PanelTitle title="Kurs mata uang" action="Basis USD" />
        <div className="rates-grid">
          {Object.entries(rates)
            .filter(([currency]) => currency !== "USD")
            .map(([currency, rate]) => (
              <div key={currency}>
                <b>{currency}</b>
                <span>{Number(rate).toLocaleString("id-ID")}</span>
              </div>
            ))}
        </div>
      </div>
    </main>
  );
}

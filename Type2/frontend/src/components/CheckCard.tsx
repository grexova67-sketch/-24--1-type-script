import React, { useState } from "react";
import { checkApi } from "../api";
import { CheckResponse } from "../types";
import useRequest from "../hooks/useRequest";
import ResultPanel from "./ResultPanel";

const CheckCard: React.FC = () => {
  const [firstName, setFirstName] = useState<string>("");
  const { data, error, loading, execute } = useRequest<CheckResponse>();

  const handleSubmit = (): void => {
    execute(() => checkApi({ firstName }));
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="method">POST</span>
        <span className="endpoint">/check</span>
      </div>
      <p className="card-desc">Проверяет наличие имени и возвращает его объект</p>
      <div className="field">
        <label className="label">Имя</label>
        <input
          className="input"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Введите имя..."
        />
      </div>
      <button className="btn" onClick={handleSubmit} disabled={loading}>
        {loading ? "Проверка..." : "Проверить"}
      </button>
      <ResultPanel data={data} error={error} />
    </div>
  );
};

export default CheckCard;

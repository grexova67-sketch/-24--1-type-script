import React, { useState } from "react";
import { colorsApi } from "../api";
import { ColorsResponse } from "../types";
import useRequest from "../hooks/useRequest";
import ResultPanel from "./ResultPanel";

const ColorsCard: React.FC = () => {
  const [id, setId] = useState<string>("");
  const [colorsInput, setColorsInput] = useState<string>("");
  const { data, error, loading, execute } = useRequest<ColorsResponse>();

  const handleSubmit = (): void => {
    const colors = colorsInput.split(",").map((c) => c.trim()).filter(Boolean);
    execute(() => colorsApi({ id: Number(id), colors }));
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="method">POST</span>
        <span className="endpoint">/colors</span>
      </div>
      <p className="card-desc">Добавляет цвета в список пользователя</p>
      <div className="field">
        <label className="label">ID пользователя</label>
        <input
          className="input"
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Номер из /sign..."
        />
      </div>
      <div className="field">
        <label className="label">Цвета через запятую</label>
        <input
          className="input"
          value={colorsInput}
          onChange={(e) => setColorsInput(e.target.value)}
          placeholder="red, green, blue..."
        />
      </div>
      <button className="btn" onClick={handleSubmit} disabled={loading}>
        {loading ? "Добавление..." : "Добавить цвета"}
      </button>
      <ResultPanel data={data} error={error} />
    </div>
  );
};

export default ColorsCard;

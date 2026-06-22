import React, { useState } from "react";
import { petApi } from "../api";
import { PetResponse } from "../types";
import useRequest from "../hooks/useRequest";
import ResultPanel from "./ResultPanel";

const PetCard: React.FC = () => {
  const [id, setId] = useState<string>("");
  const [pet, setPet] = useState<string>("");
  const { data, error, loading, execute } = useRequest<PetResponse>();

  const handleSubmit = (): void => {
    execute(() => petApi({ id: Number(id), pet }));
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="method">POST</span>
        <span className="endpoint">/pet</span>
      </div>
      <p className="card-desc">Добавляет питомца в список пользователя</p>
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
        <label className="label">Питомец</label>
        <input
          className="input"
          value={pet}
          onChange={(e) => setPet(e.target.value)}
          placeholder="Кличка питомца..."
        />
      </div>
      <button className="btn" onClick={handleSubmit} disabled={loading}>
        {loading ? "Добавление..." : "Добавить питомца"}
      </button>
      <ResultPanel data={data} error={error} />
    </div>
  );
};

export default PetCard;

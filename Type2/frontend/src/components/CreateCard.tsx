import React, { useState } from "react";
import { createApi } from "../api";
import { CreateResponse } from "../types";
import useRequest from "../hooks/useRequest";
import ResultPanel from "./ResultPanel";

const CreateCard: React.FC = () => {
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const { data, error, loading, execute } = useRequest<CreateResponse>();

  const handleSubmit = (): void => {
    execute(() => createApi({ firstName, lastName }));
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="method">POST</span>
        <span className="endpoint">/create</span>
      </div>
      <p className="card-desc">Добавляет фамилию к имени или создаёт нового пользователя</p>
      <div className="field">
        <label className="label">Имя</label>
        <input
          className="input"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="Введите имя..."
        />
      </div>
      <div className="field">
        <label className="label">Фамилия</label>
        <input
          className="input"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Введите фамилию..."
        />
      </div>
      <button className="btn" onClick={handleSubmit} disabled={loading}>
        {loading ? "Сохранение..." : "Сохранить"}
      </button>
      <ResultPanel data={data} error={error} />
    </div>
  );
};

export default CreateCard;

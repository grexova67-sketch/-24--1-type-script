import React, { useState } from "react";
import { signApi } from "../api";
import { SignResponse } from "../types";
import useRequest from "../hooks/useRequest";
import ResultPanel from "./ResultPanel";

const SignCard: React.FC = () => {
  const [firstName, setFirstName] = useState<string>("");
  const { data, error, loading, execute } = useRequest<SignResponse>();

  const handleSubmit = (): void => {
    execute(() => signApi({ firstName }));
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="method">POST</span>
        <span className="endpoint">/sign</span>
      </div>
      <p className="card-desc">Регистрирует имя в массиве и возвращает порядковый номер</p>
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
        {loading ? "Отправка..." : "Зарегистрировать"}
      </button>
      <ResultPanel data={data} error={error} />
    </div>
  );
};

export default SignCard;

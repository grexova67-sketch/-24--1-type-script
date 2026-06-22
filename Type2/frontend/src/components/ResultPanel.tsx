import React from "react";

interface Props {
  data: unknown;
  error: string | null;
}

const ResultPanel: React.FC<Props> = ({ data, error }) => {
  if (!data && !error) return null;

  return (
    <div className={`result ${error ? "result--error" : "result--ok"}`}>
      <span className="result-badge">{error ? "ОШИБКА" : "ОТВЕТ"}</span>
      {error ? (
        <p className="result-text">{error}</p>
      ) : (
        <pre className="result-json">{JSON.stringify(data, null, 2)}</pre>
      )}
    </div>
  );
};

export default ResultPanel;

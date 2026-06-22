import { useState } from "react";
import axios from "axios";

interface UseRequestResult<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
  execute: (fn: () => Promise<{ data: T }>) => Promise<void>;
  reset: () => void;
}

// Универсальный хук для любого API запроса
function useRequest<T>(): UseRequestResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const execute = async (fn: () => Promise<{ data: T }>): Promise<void> => {
    setLoading(true);
    setData(null);
    setError(null);
    try {
      const res = await fn();
      setData(res.data);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.data?.error) {
        setError(err.response.data.error as string);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Неизвестная ошибка");
      }
    } finally {
      setLoading(false);
    }
  };

  const reset = (): void => {
    setData(null);
    setError(null);
  };

  return { data, error, loading, execute, reset };
}

export default useRequest;

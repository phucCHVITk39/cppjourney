import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { fetchDatabaseSnapshot } from "../api/database";
import { emptyDatabaseSnapshot } from "../data";
import { DatabaseSnapshot } from "../types";

type DatabaseContextValue = {
  data: DatabaseSnapshot;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

const DatabaseContext = createContext<DatabaseContextValue | null>(null);

export function DatabaseProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DatabaseSnapshot>(emptyDatabaseSnapshot);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchDatabaseSnapshot());
    } catch (requestError) {
      setData(emptyDatabaseSnapshot);
      setError(requestError instanceof Error ? requestError.message : "Failed to load database.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  const value = useMemo(() => ({ data, loading, error, refresh }), [data, error, loading]);

  return <DatabaseContext.Provider value={value}>{children}</DatabaseContext.Provider>;
}

export function useDatabase() {
  const value = useContext(DatabaseContext);
  if (!value) {
    throw new Error("useDatabase must be used within DatabaseProvider.");
  }
  return value;
}

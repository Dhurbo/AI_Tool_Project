import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api.js";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTools = async () => {
    try {
      setLoading(true);
      const res = await api.get("/users/tools");
      setTools(res.data);
    } catch (err) {
      setError("Failed to load tools");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTools();
  }, []);

  return (
    <AppContext.Provider
      value={{
        tools,
        loading,
        error,
        fetchTools,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

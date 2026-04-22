import { createContext, useContext, useState, useEffect } from "react";

const ListingContext = createContext();

export const ListingProvider = ({ children }) => {
  const [records, setRecords] = useState(() => {
    try {
      const stored = localStorage.getItem("plotlist_records");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("plotlist_records", JSON.stringify(records));
  }, [records]);

  const addRecord = (record) => {
    const newRecord = { ...record, id: Date.now().toString() };
    setRecords((prev) => [...prev, newRecord]);
    return newRecord;
  };

  const updateRecord = (id, updatedData) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updatedData } : r))
    );
  };

  const deleteRecord = (id) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <ListingContext.Provider value={{ records, addRecord, updateRecord, deleteRecord }}>
      {children}
    </ListingContext.Provider>
  );
};

export const useListing = () => {
  const ctx = useContext(ListingContext);
  if (!ctx) throw new Error("useListing must be used within ListingProvider");
  return ctx;
};

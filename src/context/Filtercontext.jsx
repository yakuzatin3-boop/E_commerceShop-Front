import React, { createContext, useContext, useState } from "react";

const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    brand: "",
    maxPrice: 3000,
    sortBy: "latest",
  });

  const resetFilters = () => {
    setFilters({
      search: "",
      category: "",
      brand: "",
      maxPrice: 3000,
      sortBy: "latest",
    });
  };

  return (
    <FilterContext.Provider
      value={{
        filters,
        setFilters,
        resetFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);

  if (!context) {
    throw new Error("useFilter must be used inside FilterProvider");
  }

  return context;
};
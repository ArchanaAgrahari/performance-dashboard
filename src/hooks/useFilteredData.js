import { useMemo } from "react";

export function useFilteredData(data, { search, category, region, sortBy }) {
  return useMemo(() => {
    let result = data;

    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(
        (row) =>
          row.category.toLowerCase().includes(lowerSearch) ||
          row.region.toLowerCase().includes(lowerSearch)
      );
    }

    if (category !== "All") {
      result = result.filter((row) => row.category === category);
    }

    if (region !== "All") {
      result = result.filter((row) => row.region === region);
    }

    if (sortBy === "amount-high") {
      result = [...result].sort((a, b) => b.amount - a.amount);
    } else if (sortBy === "amount-low") {
      result = [...result].sort((a, b) => a.amount - b.amount);
    } else if (sortBy === "date-new") {
      result = [...result].sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return result;
  }, [data, search, category, region, sortBy]);
}

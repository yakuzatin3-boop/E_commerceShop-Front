import { useFilter } from "../../context/Filtercontext";

const SearchFilter = () => {
  const { filters, setFilters } = useFilter();

  return (
    <input
      type="text"
      placeholder="Search product..."
      value={filters.search}
      onChange={(e) =>
        setFilters({
          ...filters,
          search: e.target.value,
        })
      }
    />
  );
};

export default SearchFilter;
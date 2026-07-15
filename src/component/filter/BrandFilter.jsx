import { useFilter } from "../../context/Filtercontext";

const BrandFilter = ({ brands }) => {
  const { filters, setFilters } = useFilter();

  return (
    <select
      value={filters.brand}
      onChange={(e) =>
        setFilters({
          ...filters,
          brand: e.target.value,
        })
      }
    >
      <option value="">All Brands</option>

      {brands.map((brand) => (
        <option
          key={brand._id}
          value={brand._id}
        >
          {brand.name}
        </option>
      ))}
    </select>
  );
};

export default BrandFilter;
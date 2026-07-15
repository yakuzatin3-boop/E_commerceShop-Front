import React from 'react'
import { useFilter } from '../../context/Filtercontext'

function PriceFilter() {

  const [filters, setfilter] = useFilter();
  return (
    <div className='mb-4'>
       <label className="block font-medium mb-2">
        Max Price: ${filters.maxPrice}
      </label>
      <input
        type="range"
        min="0"
        max="3000"
        step="10"
        value={filters.maxPrice}
        onChange={(e) =>
          setFilters({
            ...filters,
            maxPrice: Number(e.target.value),
          })
        }
        className="w-full"
      />
    </div>
  )
}

export default PriceFilter

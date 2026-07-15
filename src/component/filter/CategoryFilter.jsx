import React from 'react'
import { useFilter } from '../../context/Filtercontext'

function CategoryFilter({ categories }) {

    const [filters, setfilter]= useFilter();

  return (
    <select value={filters.category}
            onChange={(e)=> setfilter({...filters,
                category:e.target.value
            })}>
        <option value="">All Categories</option>

      {categories.map((category) => (
        <option
          key={category._id}
          value={category._id}
        >
          {category.name}
        </option>
      ))}

    </select>
  )
}

export default CategoryFilter

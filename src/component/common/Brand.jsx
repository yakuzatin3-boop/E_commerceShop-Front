import React from "react";

function Brand({ brands }) {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      {brands?.map((brand) => (
        <div
          key={brand._id}
          className="w-32 bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
        >
          <img
            src={brand.image}
            alt={brand.name}
            className="w-full h-24 object-cover"
          />

          <div className="p-2 text-center">
            <h3 className="font-medium">{brand.name}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Brand;
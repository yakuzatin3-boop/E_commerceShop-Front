import { useBrand } from "../../context/BrandContext";

export default function BrandSection() {
  const { brands } = useBrand();

  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6">
        Top Brands
      </h2>

      <div className="flex gap-5 overflow-x-auto scroll-smooth pb-4 items-center align-center">
        {brands.map((brand) => (
          <div
            key={brand._id}
            className="
              group
              items-center
              align-center
              min-w-[100px]
              h-20
              bg-white
              rounded-2xl
              border
              overflow-hidden
              cursor-pointer
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-xl
              flex-shrink-0
            "
          >
            <div className="overflow-hidden p-4">
              <img
                src={brand.logo}
                alt={brand.name}
                className="
                  w-full
                  h-20
                  object-contain
                  transition-transform
                  duration-500
                  group-hover:scale-110
                  items-center
                  mb-3
                "
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
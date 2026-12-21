import React from "react";
import categories from "@/data/Category";
import { Checkbox } from "../ui/checkbox";
import { Slider } from "../ui/slider";

function FilterSideBar({
  categoryslug,
  subcategoryslug,
  selectedFilters,
  setSelectedFilters,
  priceRange,
  setPriceRange,
}) {
  const handleFilterChange = (slug) => {
    setSelectedFilters((prev) =>
      prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug],
    );
  };

  // All categories for /products
  const categoryList = categories.map((category) => (
    <div key={category.id}>
      <div className="flex items-center gap-3">
        <Checkbox
          className="border-gray-300"
          checked={selectedFilters.includes(category.slug)}
          onCheckedChange={() => handleFilterChange(category.slug)}
        />

        <span className="min-w-0 break-words">{category.name}</span>
      </div>

      <hr className="my-3 border-gray-300" />
    </div>
  ));

  // Find the category currently being viewed
  const selectedCategory = categories.find(
    (category) => category.slug === categoryslug,
  );

  // Subcategories of the selected category
  const subCategoryList = selectedCategory?.subcategories?.map(
    (subcategory) => (
      <div key={subcategory.id}>
        <div className="flex items-center gap-3">
          <Checkbox
            className="border-gray-300"
            checked={selectedFilters.includes(subcategory.slug)}
            onCheckedChange={() => handleFilterChange(subcategory.slug)}
          />

          <span className="min-w-0 break-words">{subcategory.name}</span>
        </div>

        <hr className="my-3 border-gray-300" />
      </div>
    ),
  );

  return (
    <div className="w-full rounded-sm border border-gray-300 px-4 pt-8 pb-16 lg:px-4">
      {/* Category / Subcategory */}
      {!subcategoryslug && (
        <div>
          <h3 className="font-semibold">
            {categoryslug ? "Subcategory" : "Category"}
          </h3>

          <div className="mt-10 max-h-[45vh] overflow-y-auto pr-1">
            {!categoryslug ? categoryList : subCategoryList}
          </div>
        </div>
      )}

      {/* Price */}
      <div className={`${!subcategoryslug ? "mt-6" : "mt-0"}`}>
        <h3 className="font-semibold">Price</h3>

        <div className="relative mt-5 px-2 pb-10">
          <div className="relative mx-auto w-[83%]">
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={1000}
              min={0}
              step={10}
              className="w-full"
            />

            {/* Minimum price */}
            <div
              className="absolute top-3 -translate-x-1/2 rounded-md bg-[#111827] px-2 py-1 text-sm text-white"
              style={{
                left: `${(priceRange[0] / 1000) * 100}%`,
              }}
            >
              ${priceRange[0].toFixed(2)}
            </div>

            {/* Maximum price */}
            <div
              className="absolute top-3 -translate-x-1/2 rounded-md bg-[#111827] px-2 py-1 text-sm text-white"
              style={{
                left: `${(priceRange[1] / 1000) * 100}%`,
              }}
            >
              ${priceRange[1].toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterSideBar;

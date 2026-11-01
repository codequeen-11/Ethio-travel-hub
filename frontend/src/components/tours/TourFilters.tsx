interface TourFiltersProps {
  category: string;
  duration: string;
  price: string;
  onCategoryChange: (value: string) => void;
  onDurationChange: (value: string) => void;
  onPriceChange: (value: string) => void;
}

const categories = [
  "All",
  "Culture",
  "Adventure",
  "Nature",
  "Wildlife",
  "History",
];

export function TourFilters({
  category,
  duration,
  price,
  onCategoryChange,
  onDurationChange,
  onPriceChange,
}: TourFiltersProps) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5">
      <div>
        <h3 className="font-semibold text-slate-900">
          Filters
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          Refine your experience
        </p>
      </div>

      {/* Category */}
      <div className="mt-6">
        <h4 className="text-sm font-semibold text-slate-900">
          Category
        </h4>

        <div className="mt-3 space-y-2">
          {categories.map((item) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-3 rounded-lg p-2 text-sm text-slate-600 hover:bg-slate-50"
            >
              <input
                type="radio"
                name="category"
                value={item}
                checked={category.toLowerCase() === item.toLowerCase()}
                onChange={() => onCategoryChange(item)}
                className="h-4 w-4 accent-teal-700"
              />

              {item}
            </label>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div className="mt-6 border-t border-slate-100 pt-6">
        <h4 className="text-sm font-semibold text-slate-900">
          Duration
        </h4>

        <div className="mt-3 space-y-2">
          {[
            { label: "Any duration", value: "all" },
            { label: "1-3 days", value: "short" },
            { label: "4-7 days", value: "medium" },
            { label: "8+ days", value: "long" },
          ].map((item) => (
            <label
              key={item.value}
              className="flex cursor-pointer items-center gap-3 rounded-lg p-2 text-sm text-slate-600 hover:bg-slate-50"
            >
              <input
                type="radio"
                name="duration"
                value={item.value}
                checked={duration === item.value}
                onChange={() => onDurationChange(item.value)}
                className="h-4 w-4 accent-teal-700"
              />

              {item.label}
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="mt-6 border-t border-slate-100 pt-6">
        <h4 className="text-sm font-semibold text-slate-900">
          Price range
        </h4>

        <div className="mt-3 space-y-2">
          {[
            { label: "All prices", value: "all" },
            { label: "Under $100", value: "under100" },
            { label: "$100 - $300", value: "100-300" },
            { label: "$300+", value: "300+" },
          ].map((item) => (
            <label
              key={item.value}
              className="flex cursor-pointer items-center gap-3 rounded-lg p-2 text-sm text-slate-600 hover:bg-slate-50"
            >
              <input
                type="radio"
                name="price"
                value={item.value}
                checked={price === item.value}
                onChange={() => onPriceChange(item.value)}
                className="h-4 w-4 accent-teal-700"
              />

              {item.label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}

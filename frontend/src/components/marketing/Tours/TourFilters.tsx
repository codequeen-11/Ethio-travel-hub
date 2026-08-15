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
  "Adventure",
  "Cultural",
  "Nature",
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
                checked={category === item}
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

        <select
          value={duration}
          onChange={(event) =>
            onDurationChange(event.target.value)
          }
          className="mt-3 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-500"
        >
          <option value="all">Any duration</option>
          <option value="short">1–3 days</option>
          <option value="medium">4–7 days</option>
          <option value="long">8+ days</option>
        </select>
      </div>

      {/* Price */}
      <div className="mt-6 border-t border-slate-100 pt-6">
        <h4 className="text-sm font-semibold text-slate-900">
          Price
        </h4>

        <select
          value={price}
          onChange={(event) =>
            onPriceChange(event.target.value)
          }
          className="mt-3 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-500"
        >
          <option value="all">Any price</option>
          <option value="under100">Under $100</option>
          <option value="100-300">$100 – $300</option>
          <option value="300+">$300+</option>
        </select>
      </div>
    </aside>
  );
}
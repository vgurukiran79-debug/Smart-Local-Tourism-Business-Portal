import { Clock, MapPin, Search, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MediaFrame } from '../components/MediaFrame';
import { Modal } from '../components/Modal';
import { usePortal } from '../context/PortalContext';
import { Restaurant } from '../types';

export function FoodPage() {
  const { restaurants } = usePortal();

  const [query, setQuery] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [selectedSpot, setSelectedSpot] = useState<Restaurant | null>(null);

  const cuisines = useMemo(
    () => Array.from(new Set(restaurants.map((r) => r.cuisineType))),
    [restaurants]
  );
  const districts = useMemo(
    () => Array.from(new Set(restaurants.map((r) => r.district))).sort(),
    [restaurants]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return restaurants.filter((r) => {
      if (
        q &&
        !r.name.toLowerCase().includes(q) &&
        !r.location.toLowerCase().includes(q) &&
        !r.popularDishes.some((d) => d.toLowerCase().includes(q))
      ) {
        return false;
      }
      if (cuisineFilter !== 'All' && r.cuisineType !== cuisineFilter) return false;
      if (districtFilter !== 'All' && r.district !== districtFilter) return false;
      return true;
    });
  }, [restaurants, query, cuisineFilter, districtFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-stone-200 pb-6">
        <p className="text-sm font-medium text-emerald-800">Regional Flavours</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          Food & Local Restaurants
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600">
          From century-old Bengaluru tiffin halls and Mysuru butter dosas to coastal Karavali
          kitchens and lively evening street food alleys.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 md:grid-cols-3">
        <label className="flex items-center gap-2 rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dish, restaurant, or city..."
            aria-label="Search restaurants or dishes"
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
          />
        </label>

        <select
          value={cuisineFilter}
          onChange={(e) => setCuisineFilter(e.target.value)}
          aria-label="Filter by cuisine"
          className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-800"
        >
          <option value="All">All Regional Cuisines</option>
          {cuisines.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={districtFilter}
          onChange={(e) => setDistrictFilter(e.target.value)}
          aria-label="Filter by district"
          className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-800"
        >
          <option value="All">All Districts</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Restaurants Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((spot) => (
          <article
            key={spot.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <MediaFrame
              src={spot.image}
              alt={spot.name}
              variant={spot.artVariant}
              aspectClass="aspect-[4/3]"
            />

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-emerald-800">{spot.cuisineType}</span>
                  <span className="flex items-center gap-1 font-semibold text-zinc-900 tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    {spot.rating.toFixed(1)}
                    <span className="font-normal text-zinc-400">
                      ({spot.reviewCount.toLocaleString('en-IN')})
                    </span>
                  </span>
                </div>

                <h2 className="mt-1.5 font-display text-xl font-semibold text-zinc-900">
                  {spot.name}
                </h2>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{spot.location}</span>
                </p>

                <p className="mt-2.5 text-sm text-zinc-600">{spot.description}</p>

                <div className="mt-3 border-t border-stone-100 pt-3 text-xs text-zinc-600">
                  <span className="font-semibold text-zinc-900">Must-try dishes: </span>
                  {spot.popularDishes.slice(0, 3).join(' · ')}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
                <div className="font-mono-tabular text-xs font-semibold text-zinc-900">
                  {spot.priceRange}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSpot(spot)}
                  className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-[#11382B] hover:bg-[#11382B] hover:text-white"
                >
                  View Details
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal
        isOpen={Boolean(selectedSpot)}
        onClose={() => setSelectedSpot(null)}
        title={selectedSpot?.name || ''}
        subtitle={selectedSpot ? `${selectedSpot.cuisineType} · ${selectedSpot.location}` : ''}
      >
        {selectedSpot && (
          <div className="space-y-5">
            <MediaFrame
              src={selectedSpot.image}
              alt={selectedSpot.name}
              variant={selectedSpot.artVariant}
              aspectClass="aspect-[16/9]"
              className="rounded-xl"
            />
            <p className="text-sm leading-relaxed text-zinc-700">{selectedSpot.description}</p>
            <div className="grid gap-3 rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 text-[#11382B]" />
                <div>
                  <div className="text-xs text-zinc-500">Opening Hours</div>
                  <div className="font-medium text-zinc-900">{selectedSpot.timings}</div>
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Average Cost</div>
                <div className="font-mono-tabular font-semibold text-zinc-900">
                  {selectedSpot.priceRange}
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Signature Menu Highlights</h4>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {selectedSpot.popularDishes.map((dish) => (
                  <li
                    key={dish}
                    className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-zinc-700"
                  >
                    {dish}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

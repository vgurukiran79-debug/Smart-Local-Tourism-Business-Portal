import { Heart, LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DestinationCard } from '../components/DestinationCard';
import { usePortal } from '../context/PortalContext';
import { DESTINATION_CATEGORIES } from '../data/tourismData';

export function ExplorePage() {
  const { destinations, wishlist } = usePortal();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState(() => searchParams.get('category') || 'All');
  const [budgetFilter, setBudgetFilter] = useState<'All' | 'Budget' | 'Mid-Range' | 'Premium'>('All');
  const [ratingFilter, setRatingFilter] = useState<number>(0);
  const [distanceFilter, setDistanceFilter] = useState<number>(0);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'popularity' | 'rating' | 'budget'>('popularity');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramQ = searchParams.get('q');
    if (paramCat) setCategoryFilter(paramCat);
    if (paramQ !== null) setQuery(paramQ);
  }, [searchParams]);

  const districts = useMemo(
    () => Array.from(new Set(destinations.map((d) => d.district))).sort(),
    [destinations]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = destinations.filter((d) => {
      if (savedOnly && !wishlist.includes(d.id)) return false;
      if (
        q &&
        !d.name.toLowerCase().includes(q) &&
        !d.location.toLowerCase().includes(q) &&
        !d.district.toLowerCase().includes(q) &&
        !d.shortDescription.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (districtFilter !== 'All' && d.district !== districtFilter) return false;
      if (categoryFilter !== 'All' && d.category !== categoryFilter) return false;
      if (budgetFilter !== 'All' && d.budgetTier !== budgetFilter) return false;
      if (ratingFilter > 0 && d.rating < ratingFilter) return false;
      if (distanceFilter > 0 && d.distanceKm > distanceFilter) return false;
      return true;
    });

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'budget') {
      return [...list].sort((a, b) => a.estimatedBudget - b.estimatedBudget);
    }
    return [...list].sort((a, b) => b.popularity - a.popularity);
  }, [
    destinations,
    wishlist,
    savedOnly,
    query,
    districtFilter,
    categoryFilter,
    budgetFilter,
    ratingFilter,
    distanceFilter,
    sortBy,
  ]);

  const resetFilters = () => {
    setIsRefreshing(true);
    setQuery('');
    setDistrictFilter('All');
    setCategoryFilter('All');
    setBudgetFilter('All');
    setRatingFilter(0);
    setDistanceFilter(0);
    setSavedOnly(false);
    setSortBy('popularity');
    setSearchParams({});
    window.setTimeout(() => setIsRefreshing(false), 180);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-stone-200 pb-6">
        <p className="text-sm font-medium text-emerald-800">Karnataka Destination Index</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          Explore Destinations
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600">
          Search by place or district, filter by travel budget, minimum rating, and driving distance,
          and save favourites to your personal wishlist.
        </p>
      </div>

      {/* Quick Category Segmented Tabs */}
      <div className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setCategoryFilter('All')}
          className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            categoryFilter === 'All'
              ? 'border-[#11382B] bg-[#11382B] text-white'
              : 'border-stone-200 bg-white text-zinc-700 hover:border-stone-300'
          }`}
        >
          All Places
        </button>
        {DESTINATION_CATEGORIES.map((c) => (
          <button
            key={c.name}
            type="button"
            onClick={() => setCategoryFilter(c.name)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              categoryFilter === c.name
                ? 'border-[#11382B] bg-[#11382B] text-white'
                : 'border-stone-200 bg-white text-zinc-700 hover:border-stone-300'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Filter Toolbar */}
      <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <label className="flex items-center gap-2 rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destination or city..."
              aria-label="Search destinations"
              className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            />
          </label>

          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            aria-label="Filter by city or district"
            className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-800 focus:border-[#11382B] focus:outline-none"
          >
            <option value="All">All Districts</option>
            {districts.map((dist) => (
              <option key={dist} value={dist}>
                {dist} District
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-800 focus:border-[#11382B] focus:outline-none"
          >
            <option value="All">All Categories</option>
            {DESTINATION_CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value as typeof budgetFilter)}
            aria-label="Filter by budget"
            className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-800 focus:border-[#11382B] focus:outline-none"
          >
            <option value="All">Any Budget</option>
            <option value="Budget">Budget (Under ₹3,000)</option>
            <option value="Mid-Range">Mid-Range (₹3,000 – ₹6,500)</option>
            <option value="Premium">Premium (₹6,500+)</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(Number(e.target.value))}
              aria-label="Minimum rating"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700"
            >
              <option value={0}>Any Rating</option>
              <option value={4.8}>4.8★ & above</option>
              <option value={4.6}>4.6★ & above</option>
              <option value={4.5}>4.5★ & above</option>
            </select>

            <select
              value={distanceFilter}
              onChange={(e) => setDistanceFilter(Number(e.target.value))}
              aria-label="Maximum distance"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700"
            >
              <option value={0}>Any Distance</option>
              <option value={150}>Within 150 km</option>
              <option value={300}>Within 300 km</option>
              <option value={450}>Within 450 km</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort destinations"
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700"
            >
              <option value="popularity">Sort: Most Popular</option>
              <option value="rating">Sort: Highest Rating</option>
              <option value="budget">Sort: Lowest Budget</option>
            </select>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                savedOnly
                  ? 'border-[#11382B] bg-emerald-50 text-[#11382B]'
                  : 'border-stone-200 bg-white text-zinc-700 hover:bg-stone-50'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${savedOnly ? 'fill-emerald-600 text-emerald-600' : ''}`} />
              Saved ({wishlist.length})
            </button>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-stone-100 hover:text-zinc-900 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-zinc-500 tabular-nums">
              Showing {filtered.length} of {destinations.length} destinations
            </span>
            <div className="flex items-center rounded-lg border border-stone-200 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`rounded-md p-1.5 transition-colors ${
                  viewMode === 'grid' ? 'bg-[#11382B] text-white' : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`rounded-md p-1.5 transition-colors ${
                  viewMode === 'list' ? 'bg-[#11382B] text-white' : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Area */}
      {isRefreshing ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="h-80 animate-pulse rounded-2xl border border-stone-200 bg-white p-5">
              <div className="h-44 rounded-xl bg-stone-200" />
              <div className="mt-4 h-5 w-2/3 rounded bg-stone-200" />
              <div className="mt-2 h-4 w-1/2 rounded bg-stone-100" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-stone-200 bg-white px-6 py-14 text-center">
          <h3 className="font-display text-xl font-semibold text-zinc-900">No matching destinations found</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">
            Try clearing one of your budget, distance, or category filters to explore all regional
            places in Karnataka.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-lg bg-[#11382B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0c291f]"
          >
            Reset All Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} layout="grid" />
          ))}
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {filtered.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} layout="list" />
          ))}
        </div>
      )}
    </div>
  );
}

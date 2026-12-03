import { Check, MapPin, Phone, Search, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MediaFrame } from '../components/MediaFrame';
import { Modal } from '../components/Modal';
import { usePortal } from '../context/PortalContext';
import { Accommodation } from '../types';

export function AccommodationPage() {
  const { accommodations, showToast } = usePortal();

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | Accommodation['type']>('All');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState(15000);
  const [selectedStay, setSelectedStay] = useState<Accommodation | null>(null);

  const districts = useMemo(
    () => Array.from(new Set(accommodations.map((a) => a.district))).sort(),
    [accommodations]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return accommodations.filter((a) => {
      if (
        q &&
        !a.name.toLowerCase().includes(q) &&
        !a.location.toLowerCase().includes(q) &&
        !a.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (typeFilter !== 'All' && a.type !== typeFilter) return false;
      if (districtFilter !== 'All' && a.district !== districtFilter) return false;
      if (a.pricePerNight > maxPrice) return false;
      return true;
    });
  }, [accommodations, query, typeFilter, districtFilter, maxPrice]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-stone-200 pb-6">
        <p className="text-sm font-medium text-emerald-800">Local Stays Directory</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          Homestays, Hotels & Eco Resorts
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600">
          Browse verified estate homestays, heritage hotels, guest houses, and budget stays across
          Karnataka. Direct host contact details are provided for trip planning—no online payments
          required.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 md:grid-cols-2 lg:grid-cols-4">
        <label className="flex items-center gap-2 rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search property or town..."
            aria-label="Search accommodation"
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
          />
        </label>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
          aria-label="Filter by stay type"
          className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-800"
        >
          <option value="All">All Stay Types</option>
          <option value="Homestay">Homestays</option>
          <option value="Hotel">Hotels</option>
          <option value="Resort">Resorts</option>
          <option value="Guest House">Guest Houses</option>
          <option value="Budget Stay">Budget Stays</option>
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

        <div className="flex flex-col justify-center px-1">
          <div className="flex items-center justify-between text-xs text-zinc-600">
            <span>Max rate / night</span>
            <span className="font-mono-tabular font-semibold text-[#11382B]">
              ₹{maxPrice.toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min={1500}
            max={15000}
            step={500}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label="Maximum nightly rate"
            className="mt-1.5 w-full accent-[#11382B]"
          />
        </div>
      </div>

      {/* Stays Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((stay) => (
          <article
            key={stay.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <MediaFrame
              src={stay.image}
              alt={stay.name}
              variant={stay.artVariant}
              aspectClass="aspect-[4/3]"
            />

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-emerald-800">{stay.type}</span>
                  <span className="flex items-center gap-1 font-semibold text-zinc-900 tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    {stay.rating.toFixed(1)}
                    <span className="font-normal text-zinc-400">({stay.reviewCount})</span>
                  </span>
                </div>

                <h2 className="mt-1.5 font-display text-xl font-semibold text-zinc-900">
                  {stay.name}
                </h2>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{stay.location}</span>
                </p>

                <p className="mt-2.5 text-sm text-zinc-600">{stay.description}</p>
                <p className="mt-2.5 text-xs text-zinc-500">{stay.amenities.slice(0, 3).join(' · ')}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
                <div>
                  <span className="font-mono-tabular text-base font-semibold text-zinc-900">
                    ₹{stay.pricePerNight.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-zinc-500"> / night est.</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedStay(stay)}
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
        isOpen={Boolean(selectedStay)}
        onClose={() => setSelectedStay(null)}
        title={selectedStay?.name || ''}
        subtitle={selectedStay ? `${selectedStay.type} · ${selectedStay.location}` : ''}
      >
        {selectedStay && (
          <div className="space-y-5">
            <MediaFrame
              src={selectedStay.image}
              alt={selectedStay.name}
              variant={selectedStay.artVariant}
              aspectClass="aspect-[16/9]"
              className="rounded-xl"
            />
            <p className="text-sm leading-relaxed text-zinc-700">{selectedStay.description}</p>

            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Included Amenities</h4>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {selectedStay.amenities.map((am) => (
                  <li key={am} className="flex items-center gap-2 text-sm text-zinc-700">
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>{am}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 bg-[#FAF9F6] p-4">
              <div>
                <div className="text-xs text-zinc-500">Estimated Nightly Tariff</div>
                <div className="font-mono-tabular text-lg font-semibold text-zinc-900">
                  ₹{selectedStay.pricePerNight.toLocaleString('en-IN')} / night
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(selectedStay.contactPhone);
                  showToast('Host contact copied', `${selectedStay.contactPhone} copied for direct inquiry.`);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#11382B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0c291f]"
              >
                <Phone className="h-4 w-4" />
                Copy Host Phone ({selectedStay.contactPhone})
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

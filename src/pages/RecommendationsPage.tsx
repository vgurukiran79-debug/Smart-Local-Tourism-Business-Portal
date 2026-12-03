import { Compass, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DestinationCard } from '../components/DestinationCard';
import { usePortal } from '../context/PortalContext';
import { Destination, InterestTag } from '../types';
import { computeRecommendations } from '../utils/recommendations';

const ALL_INTERESTS: InterestTag[] = [
  'Nature',
  'Adventure',
  'History',
  'Temples',
  'Culture',
  'Food',
  'Wildlife',
  'Photography',
];

const DEST_TYPES: Array<'Any' | Destination['destinationType']> = [
  'Any',
  'Hill Station',
  'Heritage Town',
  'Coastal',
  'Forest & Wildlife',
  'Cultural Hub',
];

export function RecommendationsPage() {
  const { destinations, currentUser, guestInterests, setUserInterests, showToast } = usePortal();

  const [selectedInterests, setSelectedInterests] = useState<InterestTag[]>(() =>
    currentUser?.interests?.length ? currentUser.interests : guestInterests
  );
  const [maxBudget, setMaxBudget] = useState(6000);
  const [maxDistanceKm, setMaxDistanceKm] = useState(450);
  const [durationDays, setDurationDays] = useState(2);
  const [destinationType, setDestinationType] = useState<'Any' | Destination['destinationType']>('Any');
  const [hasSearched, setHasSearched] = useState(true);

  const toggleInterest = (tag: InterestTag) => {
    setSelectedInterests((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const results = useMemo(() => {
    if (!hasSearched) return [];
    return computeRecommendations(destinations, {
      interests: selectedInterests,
      maxBudget,
      maxDistanceKm,
      durationDays,
      destinationType,
    }).slice(0, 6);
  }, [destinations, selectedInterests, maxBudget, maxDistanceKm, durationDays, destinationType, hasSearched]);

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    setUserInterests(selectedInterests);
    setHasSearched(true);
    showToast(
      'Recommendations updated',
      `Ranked ${destinations.length} destinations based on your preferences.`
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-emerald-800">Smart Preference Matcher</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl [text-wrap:balance]">
          Your Next Adventure Starts Here
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          Select the experiences you enjoy, set your trip budget and distance comfort, and our
          client-side scoring engine ranks Karnataka destinations with clear match reasons.
        </p>
      </div>

      {/* Preference Builder */}
      <form
        onSubmit={handleFind}
        className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <label className="text-sm font-semibold text-zinc-900">
              1. What kind of experiences inspire this trip?
            </label>
            <span className="text-xs text-zinc-500 tabular-nums">
              {selectedInterests.length} selected
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2.5">
            {ALL_INTERESTS.map((tag) => {
              const active = selectedInterests.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleInterest(tag)}
                  className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-[#11382B] bg-[#11382B] text-white'
                      : 'border-stone-200 bg-[#FAF9F6] text-zinc-700 hover:border-stone-300 hover:bg-white'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-stone-100 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="budget-range" className="font-medium text-zinc-800">
                Trip Budget
              </label>
              <span className="font-mono-tabular font-semibold text-[#11382B]">
                ₹{maxBudget.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              id="budget-range"
              type="range"
              min={1000}
              max={15000}
              step={500}
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="mt-3 w-full accent-[#11382B]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-zinc-400 tabular-nums">
              <span>₹1,000</span>
              <span>₹15,000</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="distance-range" className="font-medium text-zinc-800">
                Preferred Distance
              </label>
              <span className="font-mono-tabular font-semibold text-[#11382B]">
                Up to {maxDistanceKm} km
              </span>
            </div>
            <input
              id="distance-range"
              type="range"
              min={100}
              max={550}
              step={50}
              value={maxDistanceKm}
              onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
              className="mt-3 w-full accent-[#11382B]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-zinc-400 tabular-nums">
              <span>100 km</span>
              <span>550 km</span>
            </div>
          </div>

          <div>
            <label htmlFor="duration-select" className="block text-sm font-medium text-zinc-800">
              Travel Duration
            </label>
            <select
              id="duration-select"
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="mt-2.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
            >
              <option value={1}>1 Day (Day Trip)</option>
              <option value={2}>2 Days (Weekend)</option>
              <option value={3}>3 Days (Long Weekend)</option>
              <option value={5}>4–5 Days (Deep Circuit)</option>
            </select>
          </div>

          <div>
            <label htmlFor="type-select" className="block text-sm font-medium text-zinc-800">
              Destination Setting
            </label>
            <select
              id="type-select"
              value={destinationType}
              onChange={(e) => setDestinationType(e.target.value as typeof destinationType)}
              className="mt-2.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
            >
              {DEST_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t === 'Any' ? 'Any Destination Type' : t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5">
          <p className="flex items-center gap-2 text-xs text-zinc-500">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Preferences sync locally with your profile & home page recommendations.
          </p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-[#11382B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0c291f] whitespace-nowrap shrink-0"
          >
            <Compass className="h-4 w-4" />
            Find My Perfect Destination
          </button>
        </div>
      </form>

      {/* Ranked Results */}
      <section className="mt-10">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-semibold text-zinc-900">
            Top Matched Destinations
          </h2>
          <span className="text-xs font-medium text-zinc-500 tabular-nums">
            Ranked by weighted preference fit
          </span>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <DestinationCard
              key={item.destination.id}
              destination={item.destination}
              matchPercentage={item.matchPercentage}
              reason={item.reasons.join(' · ')}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

import {
  ArrowRight,
  Calendar,
  Compass,
  Landmark,
  MapPin,
  Mountain,
  Palette,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Trees,
  Utensils,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DestinationCard } from '../components/DestinationCard';
import { MediaFrame } from '../components/MediaFrame';
import { Modal } from '../components/Modal';
import { usePortal } from '../context/PortalContext';
import { DESTINATION_CATEGORIES, HERO_IMAGE } from '../data/tourismData';
import { DestinationCategory, LocalBusiness, TourismEvent } from '../types';
import { computeRecommendations } from '../utils/recommendations';

const CATEGORY_ICONS: Record<DestinationCategory, React.ComponentType<{ className?: string }>> = {
  'Heritage Sites': Landmark,
  Temples: Compass,
  'Nature & Waterfalls': Trees,
  Adventure: Mountain,
  Museums: Sparkles,
  'Local Markets': ShoppingBag,
  Handicrafts: Palette,
  'Cultural Experiences': Utensils,
};

const TESTIMONIALS = [
  {
    name: 'Shruti Rao',
    role: 'Architectural Photographer, Bengaluru',
    quote:
      'Used the category filters and local guide directory to plan a three-day Badami and Hampi circuit. Connecting directly with a local heritage walker transformed how we saw the ruins.',
  },
  {
    name: 'Prakash Gowda',
    role: 'Host, Silver Oak Estate Homestay (Chikmagalur)',
    quote:
      'Listing our family coffee estate on Smart Local Tourism brought guests looking specifically for authentic Malnad hospitality and plantation walks without heavy intermediary fees.',
  },
  {
    name: 'Vikramaditya Joshi',
    role: 'Solo Traveller, Pune',
    quote:
      'The preference matcher paired my ₹4,500 budget and coastal photography interest with Gokarna headland trails and Kudle stays in seconds.',
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { destinations, events, businesses, currentUser, guestInterests, savedEvents, toggleSavedEvent } =
    usePortal();

  const [heroQuery, setHeroQuery] = useState('');
  const [heroCategory, setHeroCategory] = useState('All');
  const [businessTab, setBusinessTab] = useState<'All' | LocalBusiness['category']>('All');
  const [selectedEvent, setSelectedEvent] = useState<TourismEvent | null>(null);

  const popularDestinations = useMemo(
    () => [...destinations].sort((a, b) => b.popularity - a.popularity).slice(0, 6),
    [destinations]
  );

  const activeInterests = currentUser?.interests?.length ? currentUser.interests : guestInterests;

  const personalizedRecs = useMemo(
    () =>
      computeRecommendations(destinations, {
        interests: activeInterests,
        maxBudget: 6500,
        maxDistanceKm: 480,
        durationDays: 3,
        destinationType: 'Any',
      }).slice(0, 3),
    [destinations, activeInterests]
  );

  const upcomingEvents = useMemo(() => events.slice(0, 4), [events]);

  const approvedBusinesses = useMemo(() => {
    const approved = businesses.filter((b) => b.status === 'Approved');
    if (businessTab === 'All') return approved;
    return approved.filter((b) => b.category === businessTab);
  }, [businesses, businessTab]);

  const heroSuggestions = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.district.toLowerCase().includes(q) ||
          d.location.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [destinations, heroQuery]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroQuery.trim()) params.set('q', heroQuery.trim());
    if (heroCategory !== 'All') params.set('category', heroCategory);
    navigate(`/explore${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0e2a20]">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Hampi stone chariot and Vijayanagara ruins in Karnataka at golden hour"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/85 via-zinc-950/60 to-zinc-950/35" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-wide text-emerald-300">
              Karnataka Regional Discovery Portal
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Discover the Hidden Gems Around You
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
              Explore local destinations, experience authentic culture, and discover unforgettable
              journeys across heritage citadels, misty plantations, and community kitchens.
            </p>

            {/* Hero Search Bar with Instant Suggestions */}
            <div className="relative mt-8">
              <form
                onSubmit={handleHeroSearch}
                className="grid gap-2.5 rounded-2xl bg-white p-2.5 shadow-xl sm:grid-cols-[1fr_210px_auto]"
              >
                <label className="flex items-center gap-2.5 rounded-xl bg-stone-50 px-3.5 py-2.5">
                  <Search className="h-4 w-4 shrink-0 text-zinc-400" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search Hampi, Kabini, Gokarna, Kaveri, Pattadakal..."
                    aria-label="Search destination"
                    className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
                  />
                </label>

                <select
                  value={heroCategory}
                  onChange={(e) => setHeroCategory(e.target.value)}
                  aria-label="Filter by category"
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-zinc-800 focus:border-[#11382B] focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  {DESTINATION_CATEGORIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="rounded-xl bg-[#11382B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0c291f] whitespace-nowrap shrink-0"
                >
                  Search
                </button>
              </form>

              {heroSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl">
                  <div className="border-b border-stone-100 px-4 py-2 text-[11px] font-medium text-zinc-500">
                    Quick jump to destinations
                  </div>
                  <div className="divide-y divide-stone-100">
                    {heroSuggestions.map((dest) => (
                      <Link
                        key={dest.id}
                        to={`/destinations/${dest.id}`}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-stone-50"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={dest.image}
                            alt={dest.name}
                            referrerPolicy="no-referrer"
                            className="h-10 w-14 shrink-0 rounded-lg object-cover bg-stone-200"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-zinc-900">{dest.name}</div>
                            <div className="truncate text-xs text-zinc-500">
                              {dest.category} · {dest.location}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono-tabular text-xs font-semibold text-[#11382B]">
                          {dest.rating.toFixed(1)} ★
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Primary CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
              >
                Explore Destinations
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/recommendations"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
              >
                Try AI Trip Recommendations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POPULAR DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-emerald-800">Curated Places</p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900">
              Popular Destinations Across Karnataka
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#11382B] transition-colors hover:text-emerald-700 whitespace-nowrap shrink-0"
          >
            View all {destinations.length} places
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* 3. EXPLORE BY CATEGORIES */}
      <section className="border-y border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-800">Browse by Interest</p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900">
              Explore by Categories
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Select a regional theme to filter verified places, local crafts, and heritage trails.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DESTINATION_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.name];
              return (
                <Link
                  key={cat.name}
                  to={`/explore?category=${encodeURIComponent(cat.name)}`}
                  className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-[#FAF9F6] p-5 transition-colors hover:border-[#11382B] hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#11382B]/10 text-[#11382B] transition-colors group-hover:bg-[#11382B] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-medium text-zinc-500 tabular-nums">
                      {cat.countLabel}
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-base font-semibold text-zinc-900">{cat.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">{cat.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. RECOMMENDED FOR YOU */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-emerald-800">
              Tailored to {activeInterests.slice(0, 3).join(', ')}
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900">
              Recommended for You
            </h2>
          </div>
          <Link
            to="/recommendations"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#11382B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0c291f] whitespace-nowrap shrink-0"
          >
            Personalise Trip Matcher
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {personalizedRecs.map((rec) => (
            <DestinationCard
              key={rec.destination.id}
              destination={rec.destination}
              matchPercentage={rec.matchPercentage}
              reason={rec.reasons[0]}
            />
          ))}
        </div>
      </section>

      {/* 5. UPCOMING LOCAL EVENTS */}
      <section className="border-y border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-emerald-800">Cultural Calendar</p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900">
                Upcoming Local Events
              </h2>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#11382B] hover:text-emerald-700 whitespace-nowrap shrink-0"
            >
              See full events calendar
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {upcomingEvents.map((evt) => (
              <article
                key={evt.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF9F6]"
              >
                <MediaFrame
                  src={evt.image}
                  alt={evt.title}
                  variant={evt.artVariant}
                  aspectClass="aspect-[4/3]"
                />
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="text-xs font-medium text-emerald-800">{evt.category}</div>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-zinc-900">
                      {evt.title}
                    </h3>
                    <div className="mt-2 space-y-1 text-xs text-zinc-600">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        <span>{evt.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                        <span className="truncate">{evt.location}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedEvent(evt)}
                    className="mt-4 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-[#11382B] hover:bg-[#11382B] hover:text-white"
                  >
                    View Event
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LOCAL BUSINESSES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-emerald-800">Community Commerce</p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900">
              Verified Local Businesses
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-stone-200 bg-white p-1">
            {(['All', 'Homestay', 'Restaurant', 'Local Guide', 'Handicraft Seller'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setBusinessTab(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  businessTab === tab
                    ? 'bg-[#11382B] text-white'
                    : 'text-zinc-600 hover:bg-stone-100 hover:text-zinc-900'
                }`}
              >
                {tab === 'All' ? 'All Providers' : `${tab}s`}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {approvedBusinesses.map((biz) => (
            <article
              key={biz.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white"
            >
              <MediaFrame
                src={biz.image}
                alt={biz.businessName}
                variant={biz.artVariant}
                aspectClass="aspect-[4/3]"
              />
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                    <span className="font-medium text-emerald-800">{biz.category}</span>
                    <span className="flex items-center gap-1 font-semibold text-zinc-900 tabular-nums">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      {biz.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-zinc-900">
                    {biz.businessName}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    {biz.location} · Hosted by {biz.ownerName}
                  </p>
                  <p className="mt-2.5 line-clamp-2 text-sm text-zinc-600">{biz.description}</p>
                </div>

                <div className="mt-4 border-t border-stone-100 pt-3 text-xs text-zinc-600">
                  <div className="font-mono-tabular font-semibold text-zinc-900">{biz.priceRange}</div>
                  <div className="mt-1 truncate text-zinc-500">{biz.servicesOffered.join(' · ')}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-semibold text-zinc-900">
              Own a homestay, kitchen, craft studio, or guide service?
            </h3>
            <p className="mt-1 text-sm text-zinc-600">
              Submit your business profile to reach travellers exploring your district directly.
            </p>
          </div>
          <Link
            to="/register-business"
            className="rounded-lg bg-[#11382B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0c291f] whitespace-nowrap shrink-0"
          >
            List Your Business
          </Link>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="border-y border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-emerald-800">Why Choose Smart Local Tourism</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-900 [text-wrap:balance]">
                Built to connect travellers with real regional hosts
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                Unlike generic national booking aggregators, our portal keeps cultural context,
                artisan collectives, and family-run Karnataka businesses at the centre of every
                itinerary.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-stone-200 pt-6">
                <div>
                  <div className="font-mono-tabular text-2xl font-semibold text-[#11382B]">
                    {destinations.length}+ Places
                  </div>
                  <div className="mt-1 text-xs text-zinc-600">Curated Karnataka heritage & nature trails</div>
                </div>
                <div>
                  <div className="font-mono-tabular text-2xl font-semibold text-[#11382B]">
                    0% Commission
                  </div>
                  <div className="mt-1 text-xs text-zinc-600">Direct discovery for local business listings</div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  num: '01.',
                  title: 'District-First Discovery',
                  body: 'Filter destinations by real distance, travel budget, season, and cultural category rather than sponsored ads.',
                },
                {
                  num: '02.',
                  title: 'Personalised Preference Scoring',
                  body: 'Match your travel interests—from Hoysala temples to wildlife safaris—against transparent budget and duration criteria.',
                },
                {
                  num: '03.',
                  title: 'Local Food & Stays Together',
                  body: 'Every destination links directly to nearby regional kitchens, heritage tiffin rooms, and verified Malnad or coastal stays.',
                },
                {
                  num: '04.',
                  title: 'Open Artisan Onboarding',
                  body: 'Homestay hosts, lacquerware artisans, and licensed heritage guides can register listings for moderation in minutes.',
                },
              ].map((item) => (
                <div key={item.num} className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-5">
                  <div className="font-mono-tabular text-sm font-semibold text-emerald-800">{item.num}</div>
                  <h3 className="mt-2 text-base font-semibold text-zinc-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-emerald-800">Community Voices</p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900">
            Trusted by Travellers & Local Hosts
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6"
            >
              <blockquote className="text-sm leading-relaxed text-zinc-700">“{t.quote}”</blockquote>
              <figcaption className="mt-5 border-t border-stone-100 pt-4">
                <div className="text-sm font-semibold text-zinc-900">{t.name}</div>
                <div className="text-xs text-zinc-500">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Event Detail Quick Modal */}
      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title || ''}
        subtitle={selectedEvent ? `${selectedEvent.category} · ${selectedEvent.location}` : ''}
      >
        {selectedEvent && (
          <div className="space-y-5">
            <MediaFrame
              src={selectedEvent.image}
              alt={selectedEvent.title}
              variant={selectedEvent.artVariant}
              aspectClass="aspect-[16/9]"
              className="rounded-xl"
            />
            <div className="grid gap-3 rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 text-sm sm:grid-cols-2">
              <div>
                <div className="text-xs text-zinc-500">Dates</div>
                <div className="font-medium text-zinc-900">{selectedEvent.date}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Timings</div>
                <div className="font-medium text-zinc-900">{selectedEvent.timings}</div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-xs text-zinc-500">Entry Information</div>
                <div className="font-medium text-zinc-900">{selectedEvent.entryInfo}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-zinc-700">{selectedEvent.description}</p>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Event Highlights</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-600">
                {selectedEvent.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-stone-200 pt-4">
              <button
                type="button"
                onClick={() => toggleSavedEvent(selectedEvent.id, selectedEvent.title)}
                className="rounded-lg bg-[#11382B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0c291f]"
              >
                {savedEvents.includes(selectedEvent.id) ? 'Saved in My Calendar' : 'Save Event Reminder'}
              </button>
              <Link
                to="/events"
                onClick={() => setSelectedEvent(null)}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-zinc-800 hover:bg-stone-50"
              >
                All Events
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

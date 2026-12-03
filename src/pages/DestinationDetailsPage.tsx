import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Heart,
  MapPin,
  Navigation,
  Star,
  Ticket,
  Utensils,
  BedDouble,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { MediaFrame } from '../components/MediaFrame';
import { Modal } from '../components/Modal';
import { usePortal } from '../context/PortalContext';

export function DestinationDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const {
    destinations,
    restaurants,
    accommodations,
    reviews,
    wishlist,
    toggleWishlist,
    addReview,
    showToast,
  } = usePortal();

  const navigate = useNavigate();
  const destination = destinations.find((d) => d.id === id) || destinations[0];

  const [activeSlide, setActiveSlide] = useState(0);
  const [mapZoom, setMapZoom] = useState<'regional' | 'local'>('regional');
  const [directionsOpen, setDirectionsOpen] = useState(false);

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const isSaved = wishlist.includes(destination.id);

  const galleryItems = useMemo(() => {
    if (destination.gallery && destination.gallery.length > 0) return destination.gallery;
    return [
      {
        image: destination.image,
        artVariant: destination.artVariant,
        caption: destination.name,
      },
    ];
  }, [destination]);

  useEffect(() => {
    setActiveSlide(0);
  }, [destination.id]);

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % galleryItems.length);

  const currentSlide = galleryItems[activeSlide] || galleryItems[0];

  const nearbyRestaurants = useMemo(() => {
    const exact = restaurants.filter((r) => r.district === destination.district);
    return exact.length > 0 ? exact : restaurants.slice(0, 2);
  }, [restaurants, destination.district]);

  const nearbyStays = useMemo(() => {
    const exact = accommodations.filter((a) => a.district === destination.district);
    return exact.length > 0 ? exact : accommodations.slice(0, 2);
  }, [accommodations, destination.district]);

  const destinationReviews = useMemo(
    () => reviews.filter((r) => r.destinationId === destination.id && r.status === 'Published'),
    [reviews, destination.id]
  );

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewComment.trim().length < 10) {
      setReviewError('Please write at least 10 characters sharing your experience.');
      return;
    }
    setReviewError('');
    addReview({
      destinationId: destination.id,
      destinationName: destination.name,
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewComment('');
    setReviewRating(5);
  };

  const estimatedDriveHours = Math.max(1.5, Number((destination.distanceKm / 52).toFixed(1)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb & Back */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-[#11382B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore Places
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(destination.id, destination.name)}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
            isSaved
              ? 'border-emerald-700 bg-emerald-50 text-[#11382B]'
              : 'border-stone-300 bg-white text-zinc-800 hover:border-[#11382B]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-emerald-600 text-emerald-600' : ''}`} />
          {isSaved ? 'Saved in Wishlist' : 'Add to Wishlist'}
        </button>
      </div>

      {/* Header & Gallery */}
      <div className="mt-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
          <span className="text-emerald-800">{destination.category}</span>
          <span aria-hidden="true">·</span>
          <span>{destination.location}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{destination.distanceKm} km from Bengaluru</span>
        </div>

        <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            {destination.name}
          </h1>
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 tabular-nums">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
            <span>{destination.rating.toFixed(1)}</span>
            <span className="font-normal text-zinc-500">
              ({destination.reviewCount.toLocaleString('en-IN')} reviews)
            </span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
              <div className="relative">
                <MediaFrame
                  src={currentSlide.image}
                  alt={currentSlide.caption}
                  variant={currentSlide.artVariant}
                  aspectClass="aspect-[16/9]"
                  label={currentSlide.caption}
                />
                {galleryItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-sm transition-colors hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-sm transition-colors hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between border-t border-stone-100 px-4 py-2.5 text-xs text-zinc-600">
                <span>{currentSlide.caption}</span>
                <span className="font-mono-tabular text-zinc-400">
                  {activeSlide + 1} / {galleryItems.length}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-span-3 lg:grid-cols-1 lg:grid-rows-3">
            {galleryItems.map((item, idx) => (
              <button
                key={item.caption}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`group overflow-hidden rounded-xl border text-left transition-all ${
                  activeSlide === idx
                    ? 'border-[#11382B] ring-2 ring-[#11382B]/20'
                    : 'border-stone-200 opacity-80 hover:opacity-100'
                }`}
              >
                <MediaFrame
                  src={item.image}
                  alt={item.caption}
                  variant={item.artVariant}
                  aspectClass="aspect-[4/3] lg:h-full"
                  label={item.caption}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Key Logistics Strip */}
      <div className="mt-8 grid gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-start gap-3">
          <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#11382B]" />
          <div>
            <div className="text-xs text-zinc-500">Best Time to Visit</div>
            <div className="mt-0.5 text-sm font-medium text-zinc-900">{destination.bestTimeToVisit}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#11382B]" />
          <div>
            <div className="text-xs text-zinc-500">Opening Hours</div>
            <div className="mt-0.5 text-sm font-medium text-zinc-900">{destination.openingHours}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Ticket className="mt-0.5 h-5 w-5 shrink-0 text-[#11382B]" />
          <div>
            <div className="text-xs text-zinc-500">Entry Fee</div>
            <div className="mt-0.5 text-sm font-medium text-zinc-900">{destination.entryFee}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#11382B]" />
          <div>
            <div className="text-xs text-zinc-500">Estimated Trip Budget</div>
            <div className="mt-0.5 font-mono-tabular text-sm font-semibold text-zinc-900">
              ₹{destination.estimatedBudget.toLocaleString('en-IN')} ({destination.recommendedDays} day
              {destination.recommendedDays > 1 ? 's' : ''})
            </div>
          </div>
        </div>
      </div>

      {/* Main Content + Sidebar Map */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          {/* Overview */}
          <section>
            <h2 className="font-display text-2xl font-semibold text-zinc-900">About This Destination</h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-700">{destination.fullDescription}</p>
          </section>

          {/* Main Attractions */}
          <section className="border-t border-stone-200 pt-8">
            <h2 className="font-display text-2xl font-semibold text-zinc-900">Main Attractions</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {destination.mainAttractions.map((attr) => (
                <li
                  key={attr}
                  className="flex items-start gap-2.5 rounded-xl border border-stone-200 bg-white p-3.5 text-sm text-zinc-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{attr}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Facilities & Travel Tips */}
          <section className="grid gap-8 border-t border-stone-200 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-semibold text-zinc-900">Available Facilities</h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                {destination.facilities.map((fac) => (
                  <li key={fac} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-zinc-900">Travel Tips</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-700">
                {destination.travelTips.map((tip) => (
                  <li key={tip} className="rounded-lg border border-stone-200 bg-white p-3">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Nearby Food & Stays */}
          <section className="border-t border-stone-200 pt-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-zinc-900">
                    <Utensils className="h-4 w-4 text-[#11382B]" />
                    Nearby Restaurants
                  </h3>
                  <Link to="/food" className="text-xs font-semibold text-emerald-800 hover:underline">
                    See all
                  </Link>
                </div>
                <div className="mt-3 space-y-3">
                  {nearbyRestaurants.map((r) => (
                    <Link
                      key={r.id}
                      to="/food"
                      className="block rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-[#11382B]"
                    >
                      <div className="flex items-center justify-between text-sm font-semibold text-zinc-900">
                        <span>{r.name}</span>
                        <span className="tabular-nums text-xs text-amber-700">{r.rating} ★</span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500">
                        {r.cuisineType} · {r.priceRange}
                      </p>
                      <p className="mt-1.5 text-xs text-zinc-600">{r.popularDishes.slice(0, 2).join(', ')}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-zinc-900">
                    <BedDouble className="h-4 w-4 text-[#11382B]" />
                    Nearby Stays
                  </h3>
                  <Link
                    to="/accommodation"
                    className="text-xs font-semibold text-emerald-800 hover:underline"
                  >
                    See all
                  </Link>
                </div>
                <div className="mt-3 space-y-3">
                  {nearbyStays.map((s) => (
                    <Link
                      key={s.id}
                      to="/accommodation"
                      className="block rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-[#11382B]"
                    >
                      <div className="flex items-center justify-between text-sm font-semibold text-zinc-900">
                        <span>{s.name}</span>
                        <span className="font-mono-tabular text-xs text-zinc-900">
                          ₹{s.pricePerNight.toLocaleString('en-IN')}/night
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500">
                        {s.type} · {s.location}
                      </p>
                      <p className="mt-1.5 text-xs text-zinc-600">{s.amenities.slice(0, 2).join(' · ')}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Reviews & Submit Review */}
          <section className="border-t border-stone-200 pt-8">
            <h2 className="font-display text-2xl font-semibold text-zinc-900">
              Traveller Reviews ({destinationReviews.length})
            </h2>

            <form
              onSubmit={handleReviewSubmit}
              className="mt-4 rounded-2xl border border-stone-200 bg-white p-5"
            >
              <h3 className="text-sm font-semibold text-zinc-900">Share Your Experience</h3>
              <div className="mt-3 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    aria-label={`Rate ${star} out of 5`}
                    className="rounded p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        star <= reviewRating ? 'fill-amber-500 text-amber-500' : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-medium text-zinc-500 tabular-nums">
                  {reviewRating} / 5
                </span>
              </div>

              <textarea
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder={`Write tips or highlights from visiting ${destination.name}...`}
                className="mt-3 w-full rounded-xl border border-stone-200 bg-[#FAF9F6] p-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#11382B] focus:outline-none"
              />
              {reviewError && <p className="mt-1.5 text-xs text-red-600">{reviewError}</p>}

              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  className="rounded-lg bg-[#11382B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0c291f]"
                >
                  Submit Review
                </button>
              </div>
            </form>

            <div className="mt-6 space-y-4">
              {destinationReviews.length === 0 ? (
                <p className="rounded-xl border border-stone-200 bg-white p-5 text-sm text-zinc-600">
                  No traveller reviews published yet for this spot. Be the first to leave one above.
                </p>
              ) : (
                destinationReviews.map((rev) => (
                  <article key={rev.id} className="rounded-xl border border-stone-200 bg-white p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-semibold text-zinc-900">{rev.author}</div>
                        <div className="text-xs text-zinc-500 tabular-nums">{rev.date}</div>
                      </div>
                      <div className="flex items-center gap-1 text-sm font-semibold text-zinc-900 tabular-nums">
                        <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                        <span>{rev.rating}.0</span>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-700">{rev.comment}</p>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Interactive Map UI Placeholder Column */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold text-zinc-900">
                  Location & Route Map
                </h3>
                <p className="text-xs text-zinc-500">
                  Interactive regional map placeholder · {destination.coordinates.lat.toFixed(4)}° N,{' '}
                  {destination.coordinates.lng.toFixed(4)}° E
                </p>
              </div>

              <div className="flex rounded-lg border border-stone-200 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setMapZoom('regional')}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    mapZoom === 'regional' ? 'bg-[#11382B] text-white' : 'text-zinc-600'
                  }`}
                >
                  State
                </button>
                <button
                  type="button"
                  onClick={() => setMapZoom('local')}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    mapZoom === 'local' ? 'bg-[#11382B] text-white' : 'text-zinc-600'
                  }`}
                >
                  Focus
                </button>
              </div>
            </div>

            {/* Interactive SVG Map */}
            <div className="mt-4 overflow-hidden rounded-xl border border-stone-200 bg-[#edf3ef]">
              <svg
                viewBox="0 0 100 100"
                className="h-72 w-full transition-transform duration-300"
                style={{
                  transform: mapZoom === 'local' ? 'scale(1.35)' : 'scale(1)',
                  transformOrigin: `${destination.coordinates.mapX}% ${destination.coordinates.mapY}%`,
                }}
              >
                {/* Grid lines */}
                {[20, 40, 60, 80].map((v) => (
                  <g key={v}>
                    <line x1={v} y1="0" x2={v} y2="100" stroke="#cbd5e1" strokeWidth="0.3" />
                    <line x1="0" y1={v} x2="100" y2={v} stroke="#cbd5e1" strokeWidth="0.3" />
                  </g>
                ))}

                {/* Stylized Karnataka outline */}
                <path
                  d="M28,10 L54,14 L64,28 L58,44 L75,62 L63,76 L45,92 L24,80 L14,56 L18,32 Z"
                  fill="#dceae2"
                  stroke="#7aa38e"
                  strokeWidth="0.8"
                />

                {/* Route line from Bengaluru (64,66) to destination */}
                <path
                  d={`M 64 66 Q ${(64 + destination.coordinates.mapX) / 2} ${
                    Math.min(66, destination.coordinates.mapY) - 6
                  } ${destination.coordinates.mapX} ${destination.coordinates.mapY}`}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="0.9"
                  strokeDasharray="2 1.5"
                />

                {/* Bengaluru Hub */}
                <circle cx="64" cy="66" r="1.8" fill="#52525b" />
                <text x="66.5" y="67" fontSize="3.2" fill="#3f3f46" fontWeight="600">
                  Bengaluru
                </text>

                {/* Other clickable destination pins */}
                {destinations
                  .filter((d) => d.id !== destination.id)
                  .slice(0, 8)
                  .map((other) => (
                    <g
                      key={other.id}
                      onClick={() => navigate(`/destinations/${other.id}`)}
                      className="cursor-pointer"
                    >
                      <title>{other.name}</title>
                      <circle
                        cx={other.coordinates.mapX}
                        cy={other.coordinates.mapY}
                        r="1.4"
                        fill="#10b981"
                        fillOpacity="0.6"
                      />
                    </g>
                  ))}

                {/* Active Destination Pin */}
                <circle
                  cx={destination.coordinates.mapX}
                  cy={destination.coordinates.mapY}
                  r="4.2"
                  fill="#059669"
                  fillOpacity="0.22"
                />
                <circle
                  cx={destination.coordinates.mapX}
                  cy={destination.coordinates.mapY}
                  r="2.2"
                  fill="#11382B"
                />
                <text
                  x={Math.min(72, destination.coordinates.mapX + 3)}
                  y={destination.coordinates.mapY - 2}
                  fontSize="3.4"
                  fill="#11382B"
                  fontWeight="700"
                >
                  {destination.district}
                </text>
              </svg>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FAF9F6] px-4 py-3 text-xs text-zinc-700">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#11382B]" />
                <span>{destination.location}</span>
              </div>
              <span className="font-mono-tabular font-semibold">
                {destination.distanceKm} km · ~{estimatedDriveHours} hrs drive
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDirectionsOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#11382B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0c291f]"
              >
                <Navigation className="h-4 w-4" />
                Directions
              </button>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `${destination.name} (${destination.coordinates.lat}, ${destination.coordinates.lng})`
                  );
                  showToast('Coordinates copied', `${destination.name} coordinates copied to clipboard.`);
                }}
                className="rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:bg-stone-50"
              >
                Copy GPS Pin
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Directions Modal */}
      <Modal
        isOpen={directionsOpen}
        onClose={() => setDirectionsOpen(false)}
        title={`Directions to ${destination.name}`}
        subtitle={`From Bengaluru City Centre · ${destination.distanceKm} km`}
      >
        <div className="space-y-4 text-sm text-zinc-700">
          <div className="grid gap-3 rounded-xl border border-stone-200 bg-[#FAF9F6] p-4 sm:grid-cols-3">
            <div>
              <div className="text-xs text-zinc-500">Driving Distance</div>
              <div className="font-mono-tabular font-semibold text-zinc-900">
                {destination.distanceKm} km
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">Estimated Drive</div>
              <div className="font-mono-tabular font-semibold text-zinc-900">
                {estimatedDriveHours} hours
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">Nearest Rail / Bus Hub</div>
              <div className="font-semibold text-zinc-900">{destination.district} Junction</div>
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-semibold text-zinc-900">Suggested Route Checklist (Preview)</h4>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Depart Bengaluru via National Highway corridor heading toward {destination.district} district.</li>
              <li>Stop at local highway tiffin kitchens en route for fresh filter coffee and regional breakfast.</li>
              <li>Follow district heritage signage into {destination.location}; parking is available near the main visitor entrance.</li>
            </ol>
          </div>
        </div>
      </Modal>
    </div>
  );
}

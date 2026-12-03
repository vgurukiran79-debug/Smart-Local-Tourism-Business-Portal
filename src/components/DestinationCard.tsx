import { ArrowRight, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';
import { Destination } from '../types';
import { MediaFrame } from './MediaFrame';

interface DestinationCardProps {
  destination: Destination;
  layout?: 'grid' | 'list';
  reason?: string;
  matchPercentage?: number;
}

export function DestinationCard({
  destination,
  layout = 'grid',
  reason,
  matchPercentage,
}: DestinationCardProps) {
  const { wishlist, toggleWishlist } = usePortal();
  const isSaved = wishlist.includes(destination.id);

  if (layout === 'list') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-colors duration-200 hover:border-stone-300 md:flex-row">
        <div className="relative md:w-72 md:shrink-0">
          <MediaFrame
            src={destination.image}
            alt={destination.name}
            variant={destination.artVariant}
            aspectClass="aspect-[4/3] md:h-full md:aspect-auto"
          />
          <button
            type="button"
            onClick={() => toggleWishlist(destination.id, destination.name)}
            aria-label={isSaved ? `Remove ${destination.name} from wishlist` : `Save ${destination.name} to wishlist`}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-zinc-700 shadow-sm transition-colors hover:bg-white hover:text-[#11382B]"
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-emerald-600 text-emerald-600' : ''}`} />
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
              <span className="text-emerald-800">{destination.category}</span>
              <span aria-hidden="true">·</span>
              <span>{destination.location}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{destination.distanceKm} km away</span>
            </div>

            <div className="mt-2 flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-semibold text-zinc-900">{destination.name}</h3>
              <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-zinc-900 tabular-nums">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span>{destination.rating.toFixed(1)}</span>
                <span className="font-normal text-zinc-500">({destination.reviewCount.toLocaleString('en-IN')})</span>
              </div>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{destination.shortDescription}</p>
            {reason && <p className="mt-2 text-xs font-medium text-emerald-800">{reason}</p>}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-4">
            <div className="text-sm text-zinc-600">
              Est. budget{' '}
              <span className="font-mono-tabular font-semibold text-zinc-900">
                ₹{destination.estimatedBudget.toLocaleString('en-IN')}
              </span>
              {matchPercentage !== undefined && (
                <span className="ml-3 font-mono-tabular text-xs font-semibold text-emerald-700">
                  {matchPercentage}% match
                </span>
              )}
            </div>

            <Link
              to={`/destinations/${destination.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#11382B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0c291f] whitespace-nowrap shrink-0"
            >
              View Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition-colors duration-200 hover:border-stone-300">
      <div className="relative">
        <Link to={`/destinations/${destination.id}`} className="block">
          <MediaFrame
            src={destination.image}
            alt={destination.name}
            variant={destination.artVariant}
            aspectClass="aspect-[4/3]"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(destination.id, destination.name)}
          aria-label={isSaved ? `Remove ${destination.name} from wishlist` : `Save ${destination.name} to wishlist`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-zinc-700 shadow-sm transition-colors hover:bg-white hover:text-[#11382B]"
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-emerald-600 text-emerald-600' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
            <span className="truncate font-medium text-emerald-800">{destination.category}</span>
            <span className="flex shrink-0 items-center gap-1 font-semibold text-zinc-900 tabular-nums">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              {destination.rating.toFixed(1)}
              <span className="font-normal text-zinc-400">({destination.reviewCount.toLocaleString('en-IN')})</span>
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-zinc-900">
            <Link to={`/destinations/${destination.id}`} className="hover:text-[#11382B]">
              {destination.name}
            </Link>
          </h3>

          <p className="mt-0.5 text-xs text-zinc-500">
            {destination.location}
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{destination.distanceKm} km</span>
          </p>

          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-zinc-600">
            {destination.shortDescription}
          </p>

          {reason && <p className="mt-2.5 text-xs font-medium text-emerald-800">{reason}</p>}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-3.5">
          <div className="text-xs text-zinc-500">
            <div>Est. budget</div>
            <div className="font-mono-tabular text-sm font-semibold text-zinc-900">
              ₹{destination.estimatedBudget.toLocaleString('en-IN')}
            </div>
          </div>

          {matchPercentage !== undefined ? (
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular text-xs font-semibold text-emerald-700">
                {matchPercentage}% match
              </span>
              <Link
                to={`/destinations/${destination.id}`}
                className="inline-flex items-center gap-1 rounded-lg bg-[#11382B] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0c291f] whitespace-nowrap shrink-0"
              >
                Explore
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <Link
              to={`/destinations/${destination.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-[#11382B] hover:bg-[#11382B] hover:text-white whitespace-nowrap shrink-0"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

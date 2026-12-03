import { Bookmark, Calendar, MapPin, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MediaFrame } from '../components/MediaFrame';
import { Modal } from '../components/Modal';
import { usePortal } from '../context/PortalContext';
import { TourismEvent } from '../types';

export function EventsPage() {
  const { events, savedEvents, toggleSavedEvent } = usePortal();

  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [monthFilter, setMonthFilter] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState<TourismEvent | null>(null);

  const districts = useMemo(() => Array.from(new Set(events.map((e) => e.district))).sort(), [events]);
  const months = useMemo(() => Array.from(new Set(events.map((e) => e.month))), [events]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (
        q &&
        !e.title.toLowerCase().includes(q) &&
        !e.location.toLowerCase().includes(q) &&
        !e.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (categoryFilter !== 'All' && e.category !== categoryFilter) return false;
      if (districtFilter !== 'All' && e.district !== districtFilter) return false;
      if (monthFilter !== 'All' && e.month !== monthFilter) return false;
      return true;
    });
  }, [events, query, categoryFilter, districtFilter, monthFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-stone-200 pb-6">
        <p className="text-sm font-medium text-emerald-800">Festivals & Community Gatherings</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          Local Events & Cultural Calendar
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-600">
          Discover Karnataka festivals, classical temple dance gatherings, harvest fairs, and
          community monsoon treks.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex items-center gap-2 rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search festival or town..."
            aria-label="Search events"
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
          />
        </label>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by event category"
          className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-800"
        >
          <option value="All">All Event Categories</option>
          <option value="Festival">Festivals</option>
          <option value="Cultural Programme">Cultural Programmes</option>
          <option value="Local Fair">Local Fairs</option>
          <option value="Traditional Celebration">Traditional Celebrations</option>
          <option value="Adventure Event">Adventure Events</option>
        </select>

        <select
          value={districtFilter}
          onChange={(e) => setDistrictFilter(e.target.value)}
          aria-label="Filter by district"
          className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-800"
        >
          <option value="All">All Locations</option>
          {districts.map((dist) => (
            <option key={dist} value={dist}>
              {dist}
            </option>
          ))}
        </select>

        <select
          value={monthFilter}
          onChange={(e) => setMonthFilter(e.target.value)}
          aria-label="Filter by month"
          className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-zinc-800"
        >
          <option value="All">All Months</option>
          {months.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Events Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-12 text-center">
          <h3 className="font-display text-xl font-semibold text-zinc-900">No events match your filters</h3>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategoryFilter('All');
              setDistrictFilter('All');
              setMonthFilter('All');
            }}
            className="mt-4 rounded-lg bg-[#11382B] px-4 py-2 text-sm font-semibold text-white"
          >
            Show All Events
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((evt) => {
            const isSaved = savedEvents.includes(evt.id);
            return (
              <article
                key={evt.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white"
              >
                <div className="relative">
                  <MediaFrame
                    src={evt.image}
                    alt={evt.title}
                    variant={evt.artVariant}
                    aspectClass="aspect-[4/3]"
                  />
                  <button
                    type="button"
                    onClick={() => toggleSavedEvent(evt.id, evt.title)}
                    aria-label={isSaved ? 'Remove reminder' : 'Save event reminder'}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-zinc-700 shadow-sm hover:text-[#11382B]"
                  >
                    <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-emerald-600 text-emerald-600' : ''}`} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="text-xs font-medium text-emerald-800">{evt.category}</div>
                    <h2 className="mt-1 font-display text-xl font-semibold text-zinc-900">
                      {evt.title}
                    </h2>
                    <div className="mt-2.5 space-y-1 text-xs text-zinc-600">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{evt.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                        <span>{evt.location}</span>
                      </div>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm text-zinc-600">{evt.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedEvent(evt)}
                    className="mt-5 w-full rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:border-[#11382B] hover:bg-[#11382B] hover:text-white"
                  >
                    View Details
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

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
                <div className="text-xs text-zinc-500">Event Dates</div>
                <div className="font-medium text-zinc-900">{selectedEvent.date}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Schedule</div>
                <div className="font-medium text-zinc-900">{selectedEvent.timings}</div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-xs text-zinc-500">Entry & Passes</div>
                <div className="font-medium text-zinc-900">{selectedEvent.entryInfo}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-zinc-700">{selectedEvent.description}</p>
            <div>
              <h4 className="text-sm font-semibold text-zinc-900">Key Highlights</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-600">
                {selectedEvent.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end border-t border-stone-200 pt-4">
              <button
                type="button"
                onClick={() => toggleSavedEvent(selectedEvent.id, selectedEvent.title)}
                className="rounded-lg bg-[#11382B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0c291f]"
              >
                {savedEvents.includes(selectedEvent.id) ? 'Saved in Calendar' : 'Save Event Reminder'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MediaFrame } from '../components/MediaFrame';
import { COORG_IMAGE } from '../data/tourismData';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-sm font-medium text-emerald-800">About the Portal</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl [text-wrap:balance]">
            Empowering Local Tourism Across Karnataka’s Districts
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Smart Local Tourism Business Portal is an academic engineering initiative designed to
            bridge curious travellers with grassroots tourism providers—family homestays, traditional
            tiffin kitchens, ASI-certified guides, and regional handicraft collectives.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600">
            Every recommendation, filter, and business onboarding workflow operates cleanly on
            curated local datasets, demonstrating how modern travel-tech interfaces can elevate
            sustainable regional commerce.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-lg bg-[#11382B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0c291f]"
            >
              Explore Places
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/register-business"
              className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-stone-50"
            >
              List Your Business
            </Link>
            <Link
              to="/admin"
              className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-stone-50"
            >
              View Admin Dashboard
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={COORG_IMAGE}
            alt="Western Ghats hills and coffee estates in Karnataka"
            variant="coorg"
            aspectClass="aspect-[4/3]"
            className="rounded-2xl border border-stone-200"
          />
        </div>
      </div>

      <div className="mt-14 grid gap-6 border-t border-stone-200 pt-10 sm:grid-cols-3">
        {[
          {
            num: '01.',
            title: 'Destination & Heritage Indexing',
            text: 'Structured coverage across 16+ Karnataka destinations spanning UNESCO ruins, Hoysala temples, waterfalls, and artisan clusters.',
          },
          {
            num: '02.',
            title: 'Transparent Preference Matching',
            text: 'Weighted client-side scoring pairs user interests, travel distance, and budget directly with matching regional itineraries.',
          },
          {
            num: '03.',
            title: 'Admin Moderation & Governance',
            text: 'Dedicated management workspace supporting destination CRUD, festival publishing, business approvals, and review moderation.',
          },
        ].map((card) => (
          <div key={card.num} className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="font-mono-tabular text-sm font-semibold text-emerald-800">{card.num}</div>
            <h2 className="mt-2 font-display text-xl font-semibold text-zinc-900">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{card.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

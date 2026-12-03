import { Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';

export function Footer() {
  const { portalSettings, showToast } = usePortal();

  const handleSocialClick = (platform: string) => {
    showToast(`${platform} Community`, 'Social channel link opened in portal preview.', 'info');
  };

  return (
    <footer className="border-t border-stone-200 bg-[#11382B] text-stone-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="font-display text-xl font-semibold tracking-tight text-white">
              {portalSettings.portalName}
            </Link>
            <p className="text-sm leading-relaxed text-stone-300">
              A regional discovery portal connecting curious travellers with Karnataka’s heritage
              monuments, homestays, local kitchens, and cultural artisans.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { name: 'Instagram', Icon: Instagram },
                { name: 'Facebook', Icon: Facebook },
                { name: 'Twitter', Icon: Twitter },
                { name: 'YouTube', Icon: Youtube },
              ].map(({ name, Icon }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleSocialClick(name)}
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-stone-200 transition-colors hover:border-emerald-400 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Explore Karnataka</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-300">
              <li>
                <Link to="/explore" className="transition-colors hover:text-white">
                  Explore Destinations
                </Link>
              </li>
              <li>
                <Link to="/recommendations" className="transition-colors hover:text-white">
                  AI Trip Finder
                </Link>
              </li>
              <li>
                <Link to="/events" className="transition-colors hover:text-white">
                  Local Events & Festivals
                </Link>
              </li>
              <li>
                <Link to="/food" className="transition-colors hover:text-white">
                  Food & Restaurants
                </Link>
              </li>
              <li>
                <Link to="/accommodation" className="transition-colors hover:text-white">
                  Homestays & Accommodation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Community & Portal</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-300">
              <li>
                <Link to="/register-business" className="transition-colors hover:text-white">
                  List Your Business
                </Link>
              </li>
              <li>
                <Link to="/profile" className="transition-colors hover:text-white">
                  Traveler Profile & Wishlist
                </Link>
              </li>
              <li>
                <Link to="/auth" className="transition-colors hover:text-white">
                  Login / Sign Up
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition-colors hover:text-emerald-300">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Regional Desk</h4>
            <ul className="mt-4 space-y-3 text-sm text-stone-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{portalSettings.featuredRegion}, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{portalSettings.supportEmail}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="tabular-nums">+91 80 2234 9900</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Smart Local Tourism Portal. Academic Engineering Demonstration.</p>
          <p>Frontend prototype powered by local curated datasets.</p>
        </div>
      </div>
    </footer>
  );
}

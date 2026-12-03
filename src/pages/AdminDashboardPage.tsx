import {
  Briefcase,
  Calendar,
  Check,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Pencil,
  Plus,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Modal } from '../components/Modal';
import { usePortal } from '../context/PortalContext';
import { DESTINATION_CATEGORIES } from '../data/tourismData';
import { Destination, DestinationCategory, TourismEvent } from '../types';

type AdminTab =
  | 'dashboard'
  | 'destinations'
  | 'events'
  | 'businesses'
  | 'users'
  | 'reviews'
  | 'settings';

const MONTHLY_DISCOVERY_DATA = [
  { month: 'Jul', visitors: 3400, inquiries: 420 },
  { month: 'Aug', visitors: 4100, inquiries: 530 },
  { month: 'Sep', visitors: 4850, inquiries: 640 },
  { month: 'Oct', visitors: 6900, inquiries: 980 },
  { month: 'Nov', visitors: 6400, inquiries: 890 },
  { month: 'Dec', visitors: 7250, inquiries: 1080 },
];

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const {
    destinations,
    events,
    businesses,
    users,
    reviews,
    recentActivities,
    portalSettings,
    addDestination,
    updateDestination,
    deleteDestination,
    addEvent,
    updateEvent,
    deleteEvent,
    updateBusinessStatus,
    toggleUserStatus,
    updateReviewStatus,
    deleteReview,
    updatePortalSettings,
    logoutUser,
  } = usePortal();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Destination modal state
  const [destModalOpen, setDestModalOpen] = useState(false);
  const [editingDest, setEditingDest] = useState<Destination | null>(null);
  const [destName, setDestName] = useState('');
  const [destDistrict, setDestDistrict] = useState('Mysuru');
  const [destCategory, setDestCategory] = useState<DestinationCategory>('Heritage Sites');
  const [destBudget, setDestBudget] = useState(3000);
  const [destDistance, setDestDistance] = useState(150);
  const [destRating, setDestRating] = useState(4.7);
  const [destDesc, setDestDesc] = useState('');

  // Event modal state
  const [evtModalOpen, setEvtModalOpen] = useState(false);
  const [editingEvt, setEditingEvt] = useState<TourismEvent | null>(null);
  const [evtTitle, setEvtTitle] = useState('');
  const [evtCategory, setEvtCategory] = useState<TourismEvent['category']>('Festival');
  const [evtDate, setEvtDate] = useState('');
  const [evtMonth, setEvtMonth] = useState('November');
  const [evtLocation, setEvtLocation] = useState('');
  const [evtDistrict, setEvtDistrict] = useState('');
  const [evtDesc, setEvtDesc] = useState('');

  // Settings form state
  const [settingsForm, setSettingsForm] = useState(portalSettings);

  const categoryChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    destinations.forEach((d) => {
      const short = d.category.split(' ')[0];
      counts[short] = (counts[short] || 0) + 1;
    });
    return Object.entries(counts).map(([category, count]) => ({ category, count }));
  }, [destinations]);

  const openAddDestination = () => {
    setEditingDest(null);
    setDestName('');
    setDestDistrict('Mysuru');
    setDestCategory('Heritage Sites');
    setDestBudget(3000);
    setDestDistance(150);
    setDestRating(4.7);
    setDestDesc('');
    setDestModalOpen(true);
  };

  const openEditDestination = (dest: Destination) => {
    setEditingDest(dest);
    setDestName(dest.name);
    setDestDistrict(dest.district);
    setDestCategory(dest.category);
    setDestBudget(dest.estimatedBudget);
    setDestDistance(dest.distanceKm);
    setDestRating(dest.rating);
    setDestDesc(dest.shortDescription);
    setDestModalOpen(true);
  };

  const handleSaveDestination = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destName.trim() || !destDesc.trim()) return;
    if (editingDest) {
      updateDestination(editingDest.id, {
        name: destName.trim(),
        district: destDistrict.trim(),
        location: `${destDistrict.trim()}, Karnataka`,
        category: destCategory,
        estimatedBudget: Number(destBudget),
        budgetTier: destBudget < 3000 ? 'Budget' : destBudget <= 6500 ? 'Mid-Range' : 'Premium',
        distanceKm: Number(destDistance),
        rating: Number(destRating),
        shortDescription: destDesc.trim(),
      });
    } else {
      addDestination({
        name: destName.trim(),
        district: destDistrict.trim(),
        location: `${destDistrict.trim()}, Karnataka`,
        category: destCategory,
        interests: ['Culture', 'History', 'Photography'],
        rating: Number(destRating),
        estimatedBudget: Number(destBudget),
        budgetTier: destBudget < 3000 ? 'Budget' : destBudget <= 6500 ? 'Mid-Range' : 'Premium',
        distanceKm: Number(destDistance),
        recommendedDays: 2,
        destinationType: 'Cultural Hub',
        shortDescription: destDesc.trim(),
        fullDescription: destDesc.trim(),
        artVariant: 'culture',
        gallery: [{ artVariant: 'culture', caption: destName.trim() }],
        mainAttractions: ['Heritage Zone', 'Local Artisan Market'],
        bestTimeToVisit: 'October to March',
        openingHours: '8:00 AM – 6:00 PM',
        entryFee: '₹50',
        facilities: ['Visitor desk', 'Parking', 'Drinking water'],
        travelTips: ['Visit early morning for cooler weather.'],
        coordinates: { lat: 13.0, lng: 76.5, mapX: 48, mapY: 60 },
      });
    }
    setDestModalOpen(false);
  };

  const openAddEvent = () => {
    setEditingEvt(null);
    setEvtTitle('');
    setEvtCategory('Festival');
    setEvtDate('');
    setEvtMonth('November');
    setEvtLocation('');
    setEvtDistrict('Mysuru');
    setEvtDesc('');
    setEvtModalOpen(true);
  };

  const openEditEvent = (evt: TourismEvent) => {
    setEditingEvt(evt);
    setEvtTitle(evt.title);
    setEvtCategory(evt.category);
    setEvtDate(evt.date);
    setEvtMonth(evt.month);
    setEvtLocation(evt.location);
    setEvtDistrict(evt.district);
    setEvtDesc(evt.description);
    setEvtModalOpen(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitle.trim() || !evtDate.trim()) return;
    if (editingEvt) {
      updateEvent(editingEvt.id, {
        title: evtTitle.trim(),
        category: evtCategory,
        date: evtDate.trim(),
        month: evtMonth,
        location: evtLocation.trim(),
        district: evtDistrict.trim(),
        description: evtDesc.trim(),
      });
    } else {
      addEvent({
        title: evtTitle.trim(),
        category: evtCategory,
        date: evtDate.trim(),
        month: evtMonth,
        location: evtLocation.trim() || `${evtDistrict}, Karnataka`,
        district: evtDistrict.trim() || 'Mysuru',
        description: evtDesc.trim() || 'Regional cultural gathering in Karnataka.',
        highlights: ['Cultural performances', 'Local craft & food stalls'],
        timings: '9:00 AM – 8:00 PM',
        entryInfo: 'Open public entry',
        artVariant: 'event',
      });
    }
    setEvtModalOpen(false);
  };

  const SIDEBAR_ITEMS: Array<{
    id: AdminTab;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
    { id: 'destinations', label: 'Manage Destinations', Icon: MapPin },
    { id: 'events', label: 'Manage Events', Icon: Calendar },
    { id: 'businesses', label: 'Manage Businesses', Icon: Briefcase },
    { id: 'users', label: 'Manage Users', Icon: Users },
    { id: 'reviews', label: 'Manage Reviews', Icon: MessageSquare },
    { id: 'settings', label: 'Settings', Icon: Settings },
  ];

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-[#F5F4EF] text-zinc-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-stone-200 bg-[#11382B] text-stone-100 lg:flex">
        <div>
          <div className="border-b border-white/15 px-6 py-5">
            <Link to="/" className="font-display text-lg font-semibold text-white">
              Smart Local Tourism
            </Link>
            <p className="mt-0.5 text-xs text-emerald-300">Admin Workspace</p>
          </div>

          <nav className="space-y-1 p-3" aria-label="Admin sidebar navigation">
            {SIDEBAR_ITEMS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  activeTab === id
                    ? 'bg-white/15 text-white'
                    : 'text-stone-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/15 p-3">
          <Link
            to="/"
            className="mb-1 flex w-full items-center gap-3 rounded-lg px-3.5 py-2 text-sm text-stone-300 hover:bg-white/10 hover:text-white"
          >
            Back to Public Portal
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2 text-sm font-medium text-stone-200 hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-stone-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle admin sidebar"
              className="rounded-lg border border-stone-200 p-2 text-zinc-700 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div className="text-sm text-zinc-500">
              <span>Admin</span>
              <span className="mx-2">/</span>
              <span className="font-semibold text-zinc-900">
                {SIDEBAR_ITEMS.find((i) => i.id === activeTab)?.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-stone-50"
            >
              View Live Site
            </Link>
          </div>
        </header>

        {/* Mobile Admin Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-b border-stone-200 bg-[#11382B] p-3 text-white lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {SIDEBAR_ITEMS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setActiveTab(id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                    activeTab === id ? 'bg-white/20 text-white' : 'text-stone-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="truncate">{label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl font-semibold text-zinc-900">
                  Portal Overview
                </h1>
                <p className="text-sm text-zinc-500">
                  Live summary of destinations, registered community users, partner businesses, and
                  cultural events.
                </p>
              </div>

              {/* KPI Cards */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: 'Total Destinations', value: destinations.length, note: 'Across Karnataka districts' },
                  { label: 'Registered Users', value: users.length, note: 'Tourists, hosts & admins' },
                  {
                    label: 'Local Businesses',
                    value: businesses.length,
                    note: `${businesses.filter((b) => b.status === 'Pending').length} pending approval`,
                  },
                  { label: 'Upcoming Events', value: events.length, note: 'Festivals & fairs active' },
                ].map((kpi) => (
                  <div key={kpi.label} className="rounded-xl border border-stone-200 bg-white p-5">
                    <div className="text-xs font-medium text-zinc-500">{kpi.label}</div>
                    <div className="mt-2 font-mono-tabular text-3xl font-semibold text-zinc-900">
                      {kpi.value}
                    </div>
                    <div className="mt-1 text-xs text-emerald-800">{kpi.note}</div>
                  </div>
                ))}
              </div>

              {/* Recharts Visualizations */}
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-stone-200 bg-white p-5">
                  <h2 className="text-sm font-semibold text-zinc-900">
                    Monthly Portal Discovery & Inquiries
                  </h2>
                  <p className="text-xs text-zinc-500">6-month regional travel exploration trend</p>
                  <div className="mt-4 h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MONTHLY_DISCOVERY_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                        <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#52525b' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#52525b' }} />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="visitors"
                          stroke="#11382B"
                          fill="#10b981"
                          fillOpacity={0.2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-xl border border-stone-200 bg-white p-5">
                  <h2 className="text-sm font-semibold text-zinc-900">Destinations by Category</h2>
                  <p className="text-xs text-zinc-500">Current distribution across portal taxonomy</p>
                  <div className="mt-4 h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={categoryChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                        <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#52525b' }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#52525b' }} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#11382B" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Recent Activities & Recent Business Listings */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-xl border border-stone-200 bg-white p-5 lg:col-span-5">
                  <h2 className="text-sm font-semibold text-zinc-900">Recent Portal Activities</h2>
                  <ul className="mt-4 divide-y divide-stone-100">
                    {recentActivities.slice(0, 5).map((act) => (
                      <li key={act.id} className="py-3 first:pt-0 last:pb-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-zinc-900">{act.action}</span>
                          <span className="text-[11px] text-zinc-400">{act.timestamp}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-600">{act.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="overflow-hidden rounded-xl border border-stone-200 bg-white lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
                    <h2 className="text-sm font-semibold text-zinc-900">Recent Business Listings</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('businesses')}
                      className="text-xs font-semibold text-[#11382B] hover:underline"
                    >
                      Manage all
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-stone-50 text-zinc-500">
                        <tr>
                          <th className="px-4 py-3 font-medium">Business</th>
                          <th className="px-4 py-3 font-medium">Category</th>
                          <th className="px-4 py-3 font-medium">Location</th>
                          <th className="px-4 py-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {businesses.slice(0, 5).map((biz) => (
                          <tr key={biz.id} className="hover:bg-stone-50/70">
                            <td className="px-4 py-3 font-medium text-zinc-900">{biz.businessName}</td>
                            <td className="px-4 py-3 text-zinc-600">{biz.category}</td>
                            <td className="px-4 py-3 text-zinc-600">{biz.location}</td>
                            <td className="px-4 py-3 font-medium">
                              <span
                                className={
                                  biz.status === 'Approved'
                                    ? 'text-emerald-700'
                                    : biz.status === 'Pending'
                                      ? 'text-amber-700'
                                      : 'text-red-700'
                                }
                              >
                                {biz.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MANAGE DESTINATIONS */}
          {activeTab === 'destinations' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-semibold text-zinc-900">
                    Manage Destinations ({destinations.length})
                  </h1>
                  <p className="text-sm text-zinc-500">
                    Add, edit, or delete places displayed across Explore & Recommendations.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openAddDestination}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#11382B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0c291f]"
                >
                  <Plus className="h-4 w-4" />
                  Add Destination
                </button>
              </div>

              <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-stone-200 bg-stone-50 text-xs text-zinc-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Destination</th>
                        <th className="px-4 py-3 font-medium">District</th>
                        <th className="px-4 py-3 font-medium">Category</th>
                        <th className="px-4 py-3 font-medium text-right">Budget</th>
                        <th className="px-4 py-3 font-medium text-right">Rating</th>
                        <th className="px-4 py-3 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {destinations.map((dest) => (
                        <tr key={dest.id} className="hover:bg-stone-50/70">
                          <td className="px-4 py-3 font-medium text-zinc-900">{dest.name}</td>
                          <td className="px-4 py-3 text-zinc-600">{dest.district}</td>
                          <td className="px-4 py-3 text-zinc-600">{dest.category}</td>
                          <td className="px-4 py-3 text-right font-mono-tabular text-zinc-900">
                            ₹{dest.estimatedBudget.toLocaleString('en-IN')}
                          </td>
                          <td className="px-4 py-3 text-right font-mono-tabular text-zinc-900">
                            {dest.rating.toFixed(1)}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditDestination(dest)}
                                aria-label={`Edit ${dest.name}`}
                                className="rounded-md border border-stone-200 p-1.5 text-zinc-600 hover:bg-stone-100 hover:text-zinc-900"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteDestination(dest.id)}
                                aria-label={`Delete ${dest.name}`}
                                className="rounded-md border border-stone-200 p-1.5 text-zinc-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: MANAGE EVENTS */}
          {activeTab === 'events' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-semibold text-zinc-900">
                    Manage Events ({events.length})
                  </h1>
                  <p className="text-sm text-zinc-500">
                    Schedule regional festivals, cultural programmes, and adventure meets.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openAddEvent}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#11382B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0c291f]"
                >
                  <Plus className="h-4 w-4" />
                  Add Event
                </button>
              </div>

              <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-stone-200 bg-stone-50 text-xs text-zinc-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Event Title</th>
                        <th className="px-4 py-3 font-medium">Category</th>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium">District</th>
                        <th className="px-4 py-3 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {events.map((evt) => (
                        <tr key={evt.id} className="hover:bg-stone-50/70">
                          <td className="px-4 py-3 font-medium text-zinc-900">{evt.title}</td>
                          <td className="px-4 py-3 text-zinc-600">{evt.category}</td>
                          <td className="px-4 py-3 text-zinc-600">{evt.date}</td>
                          <td className="px-4 py-3 text-zinc-600">{evt.district}</td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openEditEvent(evt)}
                                aria-label={`Edit ${evt.title}`}
                                className="rounded-md border border-stone-200 p-1.5 text-zinc-600 hover:bg-stone-100 hover:text-zinc-900"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteEvent(evt.id)}
                                aria-label={`Delete ${evt.title}`}
                                className="rounded-md border border-stone-200 p-1.5 text-zinc-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MANAGE BUSINESSES */}
          {activeTab === 'businesses' && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-2xl font-semibold text-zinc-900">
                  Manage Local Businesses ({businesses.length})
                </h1>
                <p className="text-sm text-zinc-500">
                  Approve or reject submitted homestays, kitchens, guides, and handicraft listings.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-stone-200 bg-stone-50 text-xs text-zinc-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Business</th>
                        <th className="px-4 py-3 font-medium">Owner</th>
                        <th className="px-4 py-3 font-medium">Category</th>
                        <th className="px-4 py-3 font-medium">Location</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium text-right">Moderation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {businesses.map((biz) => (
                        <tr key={biz.id} className="hover:bg-stone-50/70">
                          <td className="px-4 py-3 font-medium text-zinc-900">{biz.businessName}</td>
                          <td className="px-4 py-3 text-zinc-600">{biz.ownerName}</td>
                          <td className="px-4 py-3 text-zinc-600">{biz.category}</td>
                          <td className="px-4 py-3 text-zinc-600">{biz.location}</td>
                          <td className="px-4 py-3 font-medium">
                            <span
                              className={
                                biz.status === 'Approved'
                                  ? 'text-emerald-700'
                                  : biz.status === 'Pending'
                                    ? 'text-amber-700'
                                    : 'text-red-700'
                              }
                            >
                              {biz.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateBusinessStatus(biz.id, 'Approved')}
                                className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                              >
                                <Check className="h-3 w-3" />
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => updateBusinessStatus(biz.id, 'Rejected')}
                                className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-100"
                              >
                                <X className="h-3 w-3" />
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: MANAGE USERS */}
          {activeTab === 'users' && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-2xl font-semibold text-zinc-900">
                  Manage Users ({users.length})
                </h1>
                <p className="text-sm text-zinc-500">
                  View registered travellers, business owners, and portal administrators.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-stone-200 bg-stone-50 text-xs text-zinc-500">
                      <tr>
                        <th className="px-4 py-3 font-medium">Name</th>
                        <th className="px-4 py-3 font-medium">Email</th>
                        <th className="px-4 py-3 font-medium">City</th>
                        <th className="px-4 py-3 font-medium">Role</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                        <th className="px-4 py-3 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {users.map((u) => (
                        <tr key={u.id} className="hover:bg-stone-50/70">
                          <td className="px-4 py-3 font-medium text-zinc-900">{u.fullName}</td>
                          <td className="px-4 py-3 text-zinc-600">{u.email}</td>
                          <td className="px-4 py-3 text-zinc-600">{u.city}</td>
                          <td className="px-4 py-3 text-zinc-700">{u.role}</td>
                          <td className="px-4 py-3 font-medium">
                            <span className={u.status === 'Active' ? 'text-emerald-700' : 'text-red-700'}>
                              {u.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => toggleUserStatus(u.id)}
                              className="rounded-md border border-stone-200 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-stone-100"
                            >
                              {u.status === 'Active' ? 'Suspend' : 'Activate'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: MANAGE REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-2xl font-semibold text-zinc-900">
                  Moderate Reviews ({reviews.length})
                </h1>
                <p className="text-sm text-zinc-500">
                  Publish, flag, or remove user-submitted reviews across destinations.
                </p>
              </div>

              <div className="space-y-3">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                        <span className="font-semibold text-zinc-900">{rev.author}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rev.destinationName}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{rev.rating}/5 ★</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-semibold ${
                            rev.status === 'Published'
                              ? 'text-emerald-700'
                              : rev.status === 'Flagged'
                                ? 'text-amber-700'
                                : 'text-zinc-600'
                          }`}
                        >
                          {rev.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-zinc-700">{rev.comment}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateReviewStatus(rev.id, 'Published')}
                        className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                      >
                        Publish
                      </button>
                      <button
                        type="button"
                        onClick={() => updateReviewStatus(rev.id, 'Flagged')}
                        className="rounded-md border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                      >
                        Flag
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteReview(rev.id)}
                        aria-label="Delete review"
                        className="rounded-md border border-stone-200 p-1.5 text-zinc-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-5">
              <div>
                <h1 className="font-display text-2xl font-semibold text-zinc-900">Portal Settings</h1>
                <p className="text-sm text-zinc-500">
                  Configure portal branding and business moderation defaults.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updatePortalSettings(settingsForm);
                }}
                className="space-y-4 rounded-xl border border-stone-200 bg-white p-6"
              >
                <div>
                  <label className="block text-sm font-medium text-zinc-800">Portal Name</label>
                  <input
                    type="text"
                    value={settingsForm.portalName}
                    onChange={(e) => setSettingsForm({ ...settingsForm, portalName: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-800">Support Email</label>
                  <input
                    type="email"
                    value={settingsForm.supportEmail}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, supportEmail: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-800">Featured Region</label>
                  <input
                    type="text"
                    value={settingsForm.featuredRegion}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, featuredRegion: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
                  />
                </div>
                <label className="flex items-center gap-2.5 pt-2 text-sm text-zinc-700">
                  <input
                    type="checkbox"
                    checked={settingsForm.requireBusinessApproval}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        requireBusinessApproval: e.target.checked,
                      })
                    }
                    className="accent-[#11382B]"
                  />
                  Require admin approval before newly registered businesses go live
                </label>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="rounded-lg bg-[#11382B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0c291f]"
                  >
                    Save Settings
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Destination Modal */}
      <Modal
        isOpen={destModalOpen}
        onClose={() => setDestModalOpen(false)}
        title={editingDest ? `Edit ${editingDest.name}` : 'Add New Destination'}
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSaveDestination} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-700">Destination Name *</label>
            <input
              type="text"
              required
              value={destName}
              onChange={(e) => setDestName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-700">District *</label>
              <input
                type="text"
                required
                value={destDistrict}
                onChange={(e) => setDestDistrict(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700">Category</label>
              <select
                value={destCategory}
                onChange={(e) => setDestCategory(e.target.value as DestinationCategory)}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {DESTINATION_CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-700">Budget (₹)</label>
              <input
                type="number"
                min={500}
                value={destBudget}
                onChange={(e) => setDestBudget(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700">Distance (km)</label>
              <input
                type="number"
                min={10}
                value={destDistance}
                onChange={(e) => setDestDistance(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700">Rating</label>
              <input
                type="number"
                step="0.1"
                min={1}
                max={5}
                value={destRating}
                onChange={(e) => setDestRating(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700">Short Description *</label>
            <textarea
              rows={3}
              required
              value={destDesc}
              onChange={(e) => setDestDesc(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setDestModalOpen(false)}
              className="rounded-lg border border-stone-200 px-4 py-2 text-xs font-semibold text-zinc-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#11382B] px-4 py-2 text-xs font-semibold text-white"
            >
              {editingDest ? 'Save Changes' : 'Add Destination'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Add / Edit Event Modal */}
      <Modal
        isOpen={evtModalOpen}
        onClose={() => setEvtModalOpen(false)}
        title={editingEvt ? `Edit ${editingEvt.title}` : 'Add New Event'}
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSaveEvent} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-700">Event Title *</label>
            <input
              type="text"
              required
              value={evtTitle}
              onChange={(e) => setEvtTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-700">Category</label>
              <select
                value={evtCategory}
                onChange={(e) => setEvtCategory(e.target.value as TourismEvent['category'])}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                <option value="Festival">Festival</option>
                <option value="Cultural Programme">Cultural Programme</option>
                <option value="Local Fair">Local Fair</option>
                <option value="Traditional Celebration">Traditional Celebration</option>
                <option value="Adventure Event">Adventure Event</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700">Month</label>
              <input
                type="text"
                value={evtMonth}
                onChange={(e) => setEvtMonth(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-700">Date Label *</label>
              <input
                type="text"
                required
                placeholder="e.g., November 20, 2027"
                value={evtDate}
                onChange={(e) => setEvtDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700">District *</label>
              <input
                type="text"
                required
                value={evtDistrict}
                onChange={(e) => setEvtDistrict(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700">Venue / Location</label>
            <input
              type="text"
              value={evtLocation}
              onChange={(e) => setEvtLocation(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-700">Description</label>
            <textarea
              rows={3}
              value={evtDesc}
              onChange={(e) => setEvtDesc(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEvtModalOpen(false)}
              className="rounded-lg border border-stone-200 px-4 py-2 text-xs font-semibold text-zinc-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#11382B] px-4 py-2 text-xs font-semibold text-white"
            >
              {editingEvt ? 'Save Changes' : 'Add Event'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

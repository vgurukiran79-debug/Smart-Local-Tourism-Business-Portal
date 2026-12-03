import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ACCOMMODATION,
  INITIAL_BUSINESSES,
  INITIAL_DESTINATIONS,
  INITIAL_EVENTS,
  INITIAL_RESTAURANTS,
  INITIAL_REVIEWS,
  INITIAL_USERS,
} from '../data/tourismData';
import {
  Accommodation,
  Destination,
  InterestTag,
  LocalBusiness,
  Restaurant,
  ReviewItem,
  ToastMessage,
  TourismEvent,
  UserProfile,
} from '../types';

interface PortalSettings {
  portalName: string;
  supportEmail: string;
  featuredRegion: string;
  requireBusinessApproval: boolean;
}

interface ActivityEntry {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
}

interface PortalContextValue {
  destinations: Destination[];
  events: TourismEvent[];
  restaurants: Restaurant[];
  accommodations: Accommodation[];
  businesses: LocalBusiness[];
  reviews: ReviewItem[];
  users: UserProfile[];
  currentUser: UserProfile | null;
  wishlist: string[];
  savedEvents: string[];
  guestInterests: InterestTag[];
  portalSettings: PortalSettings;
  recentActivities: ActivityEntry[];
  toasts: ToastMessage[];
  showToast: (title: string, message?: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  toggleWishlist: (destinationId: string, destinationName?: string) => void;
  toggleSavedEvent: (eventId: string, eventTitle?: string) => void;
  setUserInterests: (interests: InterestTag[]) => void;
  loginUser: (email: string, password: string) => { ok: boolean; user?: UserProfile; error?: string };
  registerUser: (payload: {
    fullName: string;
    email: string;
    phone: string;
    city?: string;
  }) => { ok: boolean; error?: string };
  logoutUser: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addReview: (payload: { destinationId: string; destinationName: string; rating: number; comment: string }) => void;
  updateReviewStatus: (reviewId: string, status: ReviewItem['status']) => void;
  deleteReview: (reviewId: string) => void;
  addBusinessSubmission: (
    payload: Omit<LocalBusiness, 'id' | 'rating' | 'status' | 'submittedAt' | 'artVariant'>
  ) => void;
  updateBusinessStatus: (businessId: string, status: LocalBusiness['status']) => void;
  addDestination: (dest: Omit<Destination, 'id' | 'reviewCount' | 'popularity'>) => void;
  updateDestination: (id: string, updates: Partial<Destination>) => void;
  deleteDestination: (id: string) => void;
  addEvent: (evt: Omit<TourismEvent, 'id'>) => void;
  updateEvent: (id: string, updates: Partial<TourismEvent>) => void;
  deleteEvent: (id: string) => void;
  toggleUserStatus: (userId: string) => void;
  updatePortalSettings: (settings: PortalSettings) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

const STORAGE_KEYS = {
  destinations: 'slt_destinations_v2',
  events: 'slt_events_v2',
  businesses: 'slt_businesses_v2',
  reviews: 'slt_reviews_v1',
  users: 'slt_users_v1',
  currentUser: 'slt_current_user_v1',
  wishlist: 'slt_wishlist_v1',
  savedEvents: 'slt_saved_events_v1',
  guestInterests: 'slt_guest_interests_v1',
  settings: 'slt_settings_v1',
  activities: 'slt_activities_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [destinations, setDestinations] = useState<Destination[]>(() => {
    const stored = readStorage(STORAGE_KEYS.destinations, INITIAL_DESTINATIONS);
    return stored.map((item) => {
      const seed = INITIAL_DESTINATIONS.find((s) => s.id === item.id);
      if (!seed) return item;
      return {
        ...item,
        image: item.image || seed.image,
        gallery: item.gallery?.some((g) => g.image) ? item.gallery : seed.gallery,
      };
    });
  });
  const [events, setEvents] = useState<TourismEvent[]>(() => {
    const stored = readStorage(STORAGE_KEYS.events, INITIAL_EVENTS);
    return stored.map((item) => {
      const seed = INITIAL_EVENTS.find((s) => s.id === item.id);
      return seed ? { ...item, image: item.image || seed.image } : item;
    });
  });
  const [restaurants] = useState<Restaurant[]>(INITIAL_RESTAURANTS);
  const [accommodations] = useState<Accommodation[]>(INITIAL_ACCOMMODATION);
  const [businesses, setBusinesses] = useState<LocalBusiness[]>(() => {
    const stored = readStorage(STORAGE_KEYS.businesses, INITIAL_BUSINESSES);
    return stored.map((item) => {
      const seed = INITIAL_BUSINESSES.find((s) => s.id === item.id);
      return seed ? { ...item, image: item.image || seed.image } : item;
    });
  });
  const [reviews, setReviews] = useState<ReviewItem[]>(() => readStorage(STORAGE_KEYS.reviews, INITIAL_REVIEWS));
  const [users, setUsers] = useState<UserProfile[]>(() => readStorage(STORAGE_KEYS.users, INITIAL_USERS));
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() =>
    readStorage<UserProfile | null>(STORAGE_KEYS.currentUser, null)
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, ['mysore-palace', 'coorg'])
  );
  const [savedEvents, setSavedEvents] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.savedEvents, ['evt-mysuru-dasara'])
  );
  const [guestInterests, setGuestInterests] = useState<InterestTag[]>(() =>
    readStorage<InterestTag[]>(STORAGE_KEYS.guestInterests, ['Nature', 'History', 'Food'])
  );
  const [portalSettings, setPortalSettings] = useState<PortalSettings>(() =>
    readStorage<PortalSettings>(STORAGE_KEYS.settings, {
      portalName: 'Smart Local Tourism',
      supportEmail: 'hello@smartlocaltourism.in',
      featuredRegion: 'Karnataka & Western Ghats',
      requireBusinessApproval: true,
    })
  );
  const [recentActivities, setRecentActivities] = useState<ActivityEntry[]>(() =>
    readStorage<ActivityEntry[]>(STORAGE_KEYS.activities, [
      {
        id: 'act-1',
        action: 'New business application',
        detail: 'Karavali Spice & Reed Collective submitted for Udupi',
        timestamp: '2 hours ago',
      },
      {
        id: 'act-2',
        action: 'Review flagged for check',
        detail: 'Belur Chennakeshava Temple review queued for moderation',
        timestamp: '5 hours ago',
      },
      {
        id: 'act-3',
        action: 'Festival listing updated',
        detail: 'Mysuru Dasara Nadahabba schedule published',
        timestamp: 'Yesterday',
      },
      {
        id: 'act-4',
        action: 'New traveller joined',
        detail: 'Rohan Shenoy registered from Mangaluru',
        timestamp: '2 days ago',
      },
    ])
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.destinations, JSON.stringify(destinations));
  }, [destinations]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.businesses, JSON.stringify(businesses));
  }, [businesses]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.savedEvents, JSON.stringify(savedEvents));
  }, [savedEvents]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.guestInterests, JSON.stringify(guestInterests));
  }, [guestInterests]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(portalSettings));
  }, [portalSettings]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.activities, JSON.stringify(recentActivities));
  }, [recentActivities]);

  const logActivity = (action: string, detail: string) => {
    setRecentActivities((prev) => [
      { id: `act-${Date.now()}`, action, detail, timestamp: 'Just now' },
      ...prev.slice(0, 9),
    ]);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const showToast = (title: string, message?: string, type: ToastMessage['type'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 3800);
  };

  const toggleWishlist = (destinationId: string, destinationName?: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(destinationId);
      const next = exists ? prev.filter((id) => id !== destinationId) : [...prev, destinationId];
      showToast(
        exists ? 'Removed from Wishlist' : 'Saved to Wishlist',
        destinationName ? `${destinationName} ${exists ? 'removed from' : 'added to'} your saved destinations.` : undefined,
        exists ? 'info' : 'success'
      );
      return next;
    });
  };

  const toggleSavedEvent = (eventId: string, eventTitle?: string) => {
    setSavedEvents((prev) => {
      const exists = prev.includes(eventId);
      const next = exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      showToast(
        exists ? 'Reminder Removed' : 'Event Saved to Calendar',
        eventTitle,
        exists ? 'info' : 'success'
      );
      return next;
    });
  };

  const setUserInterests = (interests: InterestTag[]) => {
    setGuestInterests(interests);
    if (currentUser) {
      const updated = { ...currentUser, interests };
      setCurrentUser(updated);
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    }
  };

  const loginUser = (email: string, password: string) => {
    if (!email.trim() || password.length < 4) {
      return { ok: false, error: 'Please enter a valid email and password.' };
    }
    const normalized = email.trim().toLowerCase();
    const matched = users.find((u) => u.email.toLowerCase() === normalized);
    if (matched) {
      if (matched.status === 'Suspended') {
        return { ok: false, error: 'This demo account is currently suspended in Admin settings.' };
      }
      setCurrentUser(matched);
      showToast(`Welcome back, ${matched.fullName.split(' ')[0]}`, `Signed in as ${matched.role} (Demo Mode).`);
      return { ok: true, user: matched };
    }
    const guestProfile: UserProfile = {
      id: `usr-${Date.now()}`,
      fullName: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email: normalized,
      phone: '+91 98450 00112',
      city: 'Bengaluru',
      role: normalized.includes('admin') ? 'Admin' : 'Tourist',
      status: 'Active',
      joinedDate: new Date().toISOString().slice(0, 10),
      interests: guestInterests,
      bio: 'Explorer discovering local Karnataka culture and cuisine.',
    };
    setUsers((prev) => [guestProfile, ...prev]);
    setCurrentUser(guestProfile);
    showToast('Signed in successfully', 'Demo session created locally in your browser.');
    return { ok: true, user: guestProfile };
  };

  const registerUser = (payload: { fullName: string; email: string; phone: string; city?: string }) => {
    const normalized = payload.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalized)) {
      return { ok: false, error: 'An account with this email already exists. Please sign in instead.' };
    }
    const created: UserProfile = {
      id: `usr-${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: normalized,
      phone: payload.phone.trim(),
      city: payload.city?.trim() || 'Bengaluru',
      role: 'Tourist',
      status: 'Active',
      joinedDate: new Date().toISOString().slice(0, 10),
      interests: guestInterests,
      bio: 'New Smart Local Tourism member.',
    };
    setUsers((prev) => [created, ...prev]);
    setCurrentUser(created);
    logActivity('New user registered', `${created.fullName} joined from ${created.city}`);
    showToast('Account created', `Welcome to Smart Local Tourism, ${created.fullName}.`);
    return { ok: true };
  };

  const logoutUser = () => {
    setCurrentUser(null);
    showToast('Signed out', 'Your demo session has ended.', 'info');
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    if (updates.interests) {
      setGuestInterests(updates.interests);
    }
    showToast('Profile updated', 'Your travel preferences and profile details have been saved.');
  };

  const addReview = (payload: { destinationId: string; destinationName: string; rating: number; comment: string }) => {
    const author = currentUser?.fullName || 'Guest Traveller';
    const nextReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      destinationId: payload.destinationId,
      destinationName: payload.destinationName,
      author,
      rating: payload.rating,
      date: new Date().toISOString().slice(0, 10),
      comment: payload.comment.trim(),
      status: 'Published',
    };
    setReviews((prev) => [nextReview, ...prev]);
    setDestinations((prev) =>
      prev.map((d) => {
        if (d.id !== payload.destinationId) return d;
        const newCount = d.reviewCount + 1;
        const nextRating = Number(((d.rating * d.reviewCount + payload.rating) / newCount).toFixed(1));
        return { ...d, reviewCount: newCount, rating: nextRating };
      })
    );
    logActivity('Review published', `${author} rated ${payload.destinationName} (${payload.rating}/5)`);
    showToast('Review submitted', `Thank you for reviewing ${payload.destinationName}.`);
  };

  const updateReviewStatus = (reviewId: string, status: ReviewItem['status']) => {
    setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, status } : r)));
    showToast('Review status updated', `Marked as ${status}.`, 'info');
  };

  const deleteReview = (reviewId: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    showToast('Review deleted', 'The review has been removed.', 'info');
  };

  const addBusinessSubmission: PortalContextValue['addBusinessSubmission'] = (payload) => {
    const newBiz: LocalBusiness = {
      ...payload,
      id: `biz-${Date.now()}`,
      rating: 4.8,
      status: portalSettings.requireBusinessApproval ? 'Pending' : 'Approved',
      submittedAt: new Date().toISOString().slice(0, 10),
      artVariant:
        payload.category === 'Homestay'
          ? 'stay'
          : payload.category === 'Restaurant'
            ? 'food'
            : payload.category === 'Handicraft Seller'
              ? 'handicrafts'
              : 'culture',
    };
    setBusinesses((prev) => [newBiz, ...prev]);
    logActivity('Business listing submitted', `${newBiz.businessName} (${newBiz.category}) in ${newBiz.location}`);
    showToast(
      'Business listing submitted',
      `${newBiz.businessName} is now ${newBiz.status === 'Pending' ? 'queued for admin approval' : 'live in the portal'}.`
    );
  };

  const updateBusinessStatus = (businessId: string, status: LocalBusiness['status']) => {
    setBusinesses((prev) => prev.map((b) => (b.id === businessId ? { ...b, status } : b)));
    logActivity(`Business ${status.toLowerCase()}`, `Updated listing status to ${status}`);
    showToast(`Listing ${status}`, `Business status updated to ${status}.`, status === 'Rejected' ? 'info' : 'success');
  };

  const addDestination: PortalContextValue['addDestination'] = (dest) => {
    const slug = dest.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const next: Destination = {
      ...dest,
      id: `${slug}-${Date.now().toString().slice(-4)}`,
      reviewCount: 1,
      popularity: 85,
    };
    setDestinations((prev) => [next, ...prev]);
    logActivity('Destination added', `${next.name} (${next.district})`);
    showToast('Destination added', `${next.name} is now listed on Explore Places.`);
  };

  const updateDestination = (id: string, updates: Partial<Destination>) => {
    setDestinations((prev) => prev.map((d) => (d.id === id ? { ...d, ...updates } : d)));
    logActivity('Destination updated', `Modified destination details`);
    showToast('Destination updated', 'Changes saved.');
  };

  const deleteDestination = (id: string) => {
    const target = destinations.find((d) => d.id === id);
    setDestinations((prev) => prev.filter((d) => d.id !== id));
    logActivity('Destination deleted', target ? target.name : id);
    showToast('Destination deleted', target ? `${target.name} removed.` : undefined, 'info');
  };

  const addEvent: PortalContextValue['addEvent'] = (evt) => {
    const next: TourismEvent = { ...evt, id: `evt-${Date.now()}` };
    setEvents((prev) => [next, ...prev]);
    logActivity('Event created', `${next.title} (${next.district})`);
    showToast('Event added', `${next.title} published to Events.`);
  };

  const updateEvent = (id: string, updates: Partial<TourismEvent>) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
    showToast('Event updated', 'Event details saved.');
  };

  const deleteEvent = (id: string) => {
    const target = events.find((e) => e.id === id);
    setEvents((prev) => prev.filter((e) => e.id !== id));
    logActivity('Event removed', target ? target.title : id);
    showToast('Event deleted', target ? `${target.title} removed.` : undefined, 'info');
  };

  const toggleUserStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u))
    );
    showToast('User status updated', 'Account state toggled.', 'info');
  };

  const updatePortalSettings = (settings: PortalSettings) => {
    setPortalSettings(settings);
    logActivity('Settings updated', 'Admin updated portal configuration');
    showToast('Settings saved', 'Portal preferences updated.');
  };

  return (
    <PortalContext.Provider
      value={{
        destinations,
        events,
        restaurants,
        accommodations,
        businesses,
        reviews,
        users,
        currentUser,
        wishlist,
        savedEvents,
        guestInterests,
        portalSettings,
        recentActivities,
        toasts,
        showToast,
        dismissToast,
        toggleWishlist,
        toggleSavedEvent,
        setUserInterests,
        loginUser,
        registerUser,
        logoutUser,
        updateProfile,
        addReview,
        updateReviewStatus,
        deleteReview,
        addBusinessSubmission,
        updateBusinessStatus,
        addDestination,
        updateDestination,
        deleteDestination,
        addEvent,
        updateEvent,
        deleteEvent,
        toggleUserStatus,
        updatePortalSettings,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used inside PortalProvider');
  }
  return ctx;
}

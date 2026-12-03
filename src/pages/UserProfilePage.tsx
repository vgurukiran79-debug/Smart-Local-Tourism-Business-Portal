import { LogOut, Pencil, Star, Trash2, User } from 'lucide-react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DestinationCard } from '../components/DestinationCard';
import { usePortal } from '../context/PortalContext';
import { InterestTag } from '../types';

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

export function UserProfilePage() {
  const navigate = useNavigate();
  const {
    currentUser,
    destinations,
    wishlist,
    reviews,
    guestInterests,
    setUserInterests,
    updateProfile,
    deleteReview,
    logoutUser,
  } = usePortal();

  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(currentUser?.fullName || 'Guest Explorer');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 98450 00112');
  const [city, setCity] = useState(currentUser?.city || 'Bengaluru');
  const [bio, setBio] = useState(
    currentUser?.bio || 'Exploring Karnataka heritage trails and local homestays.'
  );

  const savedDestinations = destinations.filter((d) => wishlist.includes(d.id));
  const userReviews = currentUser
    ? reviews.filter((r) => r.author.toLowerCase() === currentUser.fullName.toLowerCase())
    : reviews.slice(0, 2);

  const activeInterests = currentUser?.interests || guestInterests;

  const toggleInterest = (tag: InterestTag) => {
    const next = activeInterests.includes(tag)
      ? activeInterests.filter((t) => t !== tag)
      : [...activeInterests, tag];
    setUserInterests(next);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser) {
      updateProfile({ fullName, phone, city, bio });
    }
    setIsEditing(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#11382B] text-white">
            <User className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
              <span>{currentUser ? currentUser.role : 'Guest Preview'}</span>
              <span aria-hidden="true">·</span>
              <span>{currentUser?.city || city}</span>
            </div>
            <h1 className="font-display text-2xl font-semibold text-zinc-900">
              {currentUser ? currentUser.fullName : 'Guest Traveller'}
            </h1>
            <p className="text-xs text-zinc-500">
              {currentUser ? currentUser.email : 'Sign in to persist custom profile details'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {currentUser ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setFullName(currentUser.fullName);
                  setPhone(currentUser.phone);
                  setCity(currentUser.city);
                  setBio(currentUser.bio);
                  setIsEditing((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-4 py-2 text-xs font-semibold text-zinc-800 hover:bg-stone-50"
              >
                <Pencil className="h-3.5 w-3.5" />
                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
              </button>
              {currentUser.role === 'Admin' && (
                <Link
                  to="/admin"
                  className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
                >
                  Open Admin Dashboard
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  logoutUser();
                  navigate('/');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#11382B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0c291f]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="rounded-lg bg-[#11382B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0c291f]"
            >
              Login / Create Account
            </Link>
          )}
        </div>
      </div>

      {/* Edit Profile Form */}
      {isEditing && currentUser && (
        <form
          onSubmit={handleSaveProfile}
          className="mt-6 rounded-2xl border border-stone-200 bg-white p-6"
        >
          <h2 className="font-display text-xl font-semibold text-zinc-900">Edit Profile Information</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-zinc-700">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700">Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700">Home City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-xs font-medium text-zinc-700">Travel Bio</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm"
            />
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              className="rounded-lg bg-[#11382B] px-5 py-2 text-sm font-semibold text-white"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}

      {/* Travel Interests */}
      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-zinc-900">Travel Interests</h2>
            <p className="text-xs text-zinc-500">
              Select interests to personalise your Home and AI Recommendations feed.
            </p>
          </div>
          <Link to="/recommendations" className="text-xs font-semibold text-[#11382B] hover:underline">
            Open AI Trip Matcher →
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {ALL_INTERESTS.map((tag) => {
            const active = activeInterests.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleInterest(tag)}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#11382B] bg-[#11382B] text-white'
                    : 'border-stone-200 bg-[#FAF9F6] text-zinc-700 hover:border-stone-300'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </section>

      {/* Saved Destinations & Wishlist */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-zinc-900">
            Saved Destinations & Wishlist ({savedDestinations.length})
          </h2>
          <Link to="/explore" className="text-xs font-semibold text-[#11382B] hover:underline">
            Explore more places
          </Link>
        </div>

        {savedDestinations.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-8 text-center">
            <p className="text-sm text-zinc-600">
              Your wishlist is empty. Tap the heart icon on any destination card to save it here.
            </p>
            <Link
              to="/explore"
              className="mt-4 inline-block rounded-lg bg-[#11382B] px-4 py-2 text-xs font-semibold text-white"
            >
              Browse Destinations
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        )}
      </section>

      {/* My Reviews */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-zinc-900">
          {currentUser ? 'My Reviews' : 'Recent Community Reviews'}
        </h2>
        <div className="mt-4 space-y-3">
          {userReviews.length === 0 ? (
            <div className="rounded-xl border border-stone-200 bg-white p-6 text-sm text-zinc-600">
              You haven’t posted any reviews yet. Visit a destination detail page to share feedback.
            </div>
          ) : (
            userReviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-start"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <Link
                      to={`/destinations/${rev.destinationId}`}
                      className="font-semibold text-[#11382B] hover:underline"
                    >
                      {rev.destinationName}
                    </Link>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{rev.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-0.5 font-semibold text-zinc-900">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      {rev.rating}.0
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-700">{rev.comment}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteReview(rev.id)}
                  aria-label="Delete review"
                  className="inline-flex items-center gap-1 self-start rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

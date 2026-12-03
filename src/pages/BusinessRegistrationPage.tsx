import { CheckCircle2, ImagePlus, Upload } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';
import { LocalBusiness } from '../types';

interface FormErrors {
  businessName?: string;
  ownerName?: string;
  location?: string;
  contactNumber?: string;
  description?: string;
  servicesOffered?: string;
  priceRange?: string;
}

export function BusinessRegistrationPage() {
  const { addBusinessSubmission } = usePortal();

  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [category, setCategory] = useState<LocalBusiness['category']>('Homestay');
  const [location, setLocation] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [description, setDescription] = useState('');
  const [servicesInput, setServicesInput] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [photoName, setPhotoName] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBusinessName, setSubmittedBusinessName] = useState<string | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (businessName.trim().length < 3) next.businessName = 'Enter a valid business name (min 3 characters).';
    if (ownerName.trim().length < 2) next.ownerName = 'Enter the owner or host name.';
    if (location.trim().length < 3) next.location = 'Specify town and district (e.g., Madikeri, Kodagu).';
    if (!/^[+\d\s-]{8,16}$/.test(contactNumber.trim())) {
      next.contactNumber = 'Enter a valid 10-digit Indian phone number.';
    }
    if (description.trim().length < 20) {
      next.description = 'Provide at least 20 characters describing your hospitality or service.';
    }
    if (!servicesInput.trim()) {
      next.servicesOffered = 'List at least one service (comma-separated).';
    }
    if (!priceRange.trim()) {
      next.priceRange = 'Enter an estimated price range (e.g., ₹2,500 – ₹4,000 / night).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const servicesOffered = servicesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    addBusinessSubmission({
      businessName: businessName.trim(),
      ownerName: ownerName.trim(),
      category,
      location: location.trim(),
      contactNumber: contactNumber.trim(),
      description: description.trim(),
      servicesOffered,
      priceRange: priceRange.trim(),
      image: photoPreview,
    });

    setSubmittedBusinessName(businessName.trim());
    setBusinessName('');
    setOwnerName('');
    setLocation('');
    setContactNumber('');
    setDescription('');
    setServicesInput('');
    setPriceRange('');
    setPhotoPreview(undefined);
    setPhotoName('');
    setErrors({});
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-stone-200 pb-6">
        <p className="text-sm font-medium text-emerald-800">Local Partner Onboarding</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          List Your Local Tourism Business
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Register your Karnataka homestay, regional restaurant, heritage guide service, or
          handicraft studio. Submissions are stored locally for demonstration and appear inside the
          Admin moderation queue.
        </p>
      </div>

      {submittedBusinessName && (
        <div
          role="status"
          className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <h2 className="text-sm font-semibold text-emerald-950">
                Listing submitted for “{submittedBusinessName}”
              </h2>
              <p className="mt-0.5 text-xs text-emerald-900">
                Your application is saved locally and ready for review in the Admin Dashboard under
                Manage Businesses.
              </p>
            </div>
          </div>
          <Link
            to="/admin"
            className="rounded-lg bg-[#11382B] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0"
          >
            Review in Admin
          </Link>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 space-y-6 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="biz-name" className="block text-sm font-medium text-zinc-800">
              Business Name *
            </label>
            <input
              id="biz-name"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g., Malnad Pepper Grove Homestay"
              className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
            />
            {errors.businessName && <p className="mt-1 text-xs text-red-600">{errors.businessName}</p>}
          </div>

          <div>
            <label htmlFor="owner-name" className="block text-sm font-medium text-zinc-800">
              Owner / Host Name *
            </label>
            <input
              id="owner-name"
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="e.g., Suresh Gowda"
              className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
            />
            {errors.ownerName && <p className="mt-1 text-xs text-red-600">{errors.ownerName}</p>}
          </div>

          <div>
            <label htmlFor="biz-category" className="block text-sm font-medium text-zinc-800">
              Business Category *
            </label>
            <select
              id="biz-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as LocalBusiness['category'])}
              className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
            >
              <option value="Homestay">Homestay</option>
              <option value="Restaurant">Restaurant</option>
              <option value="Local Guide">Local Guide</option>
              <option value="Handicraft Seller">Handicraft Seller</option>
            </select>
          </div>

          <div>
            <label htmlFor="biz-location" className="block text-sm font-medium text-zinc-800">
              Location & District *
            </label>
            <input
              id="biz-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Mudigere, Chikmagalur"
              className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
            />
            {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
          </div>

          <div>
            <label htmlFor="biz-contact" className="block text-sm font-medium text-zinc-800">
              Contact Number *
            </label>
            <input
              id="biz-contact"
              type="tel"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              placeholder="+91 98450 12345"
              className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
            />
            {errors.contactNumber && (
              <p className="mt-1 text-xs text-red-600">{errors.contactNumber}</p>
            )}
          </div>

          <div>
            <label htmlFor="biz-price" className="block text-sm font-medium text-zinc-800">
              Estimated Price Range *
            </label>
            <input
              id="biz-price"
              type="text"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              placeholder="e.g., ₹2,800 – ₹4,200 / night"
              className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
            />
            {errors.priceRange && <p className="mt-1 text-xs text-red-600">{errors.priceRange}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="biz-services" className="block text-sm font-medium text-zinc-800">
            Services Offered (comma-separated) *
          </label>
          <input
            id="biz-services"
            type="text"
            value={servicesInput}
            onChange={(e) => setServicesInput(e.target.value)}
            placeholder="e.g., Estate Stay, Traditional Malnad Breakfast, Guided Nature Walk"
            className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
          />
          {errors.servicesOffered && (
            <p className="mt-1 text-xs text-red-600">{errors.servicesOffered}</p>
          )}
        </div>

        <div>
          <label htmlFor="biz-desc" className="block text-sm font-medium text-zinc-800">
            Business Description *
          </label>
          <textarea
            id="biz-desc"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your setting, local heritage connection, specialties, and what guests can expect..."
            className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#11382B] focus:outline-none"
          />
          {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-800">
            Upload Business Photos (Optional Preview)
          </label>
          <div className="mt-2 flex flex-col items-start gap-4 rounded-xl border border-dashed border-stone-300 bg-[#FAF9F6] p-5 sm:flex-row sm:items-center">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-[#11382B]">
              <Upload className="h-4 w-4 text-[#11382B]" />
              <span>Choose Photo</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="sr-only"
              />
            </label>

            {photoPreview ? (
              <div className="flex items-center gap-3">
                <img
                  src={photoPreview}
                  alt="Business preview"
                  className="h-14 w-20 rounded-lg border border-stone-200 object-cover"
                />
                <span className="text-xs text-zinc-600">{photoName}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <ImagePlus className="h-4 w-4" />
                <span>JPG or PNG preview stored locally in browser state</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5">
          <p className="text-xs text-zinc-500">Frontend prototype validation · No server upload</p>
          <button
            type="submit"
            className="rounded-lg bg-[#11382B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0c291f]"
          >
            Submit Listing
          </button>
        </div>
      </form>
    </div>
  );
}

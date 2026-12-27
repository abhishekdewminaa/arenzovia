"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ALL_CALCULATORS, getCalculatorBySlug } from "@/data/calculators";
import { US_STATES, getStateBySlug } from "@/data/states";
import { submitClassifiedListing, uploadListingPhoto } from "@/lib/classifieds-store";
import { formatCurrency } from "@/lib/pricing";
import { CalculatorSnapshot, ClassifiedAdType } from "@/types/classifieds";

const STEPS = [
  { num: 1, label: "Type & Category" },
  { num: 2, label: "Details & Photos" },
  { num: 3, label: "Budget & Location" },
  { num: 4, label: "Contact & Publish" },
] as const;

export function PostClassifiedForm() {
  const [step, setStep] = useState<number>(1);
  const [stepError, setStepError] = useState<string>("");

  const [adType, setAdType] = useState<ClassifiedAdType>("job_request");
  const [categorySlug, setCategorySlug] = useState<string>(ALL_CALCULATORS[0].slug);
  const [stateSlug, setStateSlug] = useState<string>("texas");
  const [city, setCity] = useState<string>("");
  const [zipCode, setZipCode] = useState<string>("");
  const [serviceRadiusMiles, setServiceRadiusMiles] = useState<number>(50);
  const [openThisWeek, setOpenThisWeek] = useState<boolean>(false);
  const [beforeImage, setBeforeImage] = useState<string>("");
  const [afterImage, setAfterImage] = useState<string>("");
  const [licenseDocUrl, setLicenseDocUrl] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [priceMin, setPriceMin] = useState<string>("5000");
  const [priceMax, setPriceMax] = useState<string>("12000");
  const [contactName, setContactName] = useState<string>("");
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>("");
  const [licenseNumber, setLicenseNumber] = useState<string>("");
  const [requestFeatured, setRequestFeatured] = useState<boolean>(false);
  const [images, setImages] = useState<string[]>([]);
  const [uploadingPhoto, setUploadingPhoto] = useState<boolean>(false);
  const [snapshot, setSnapshot] = useState<CalculatorSnapshot | undefined>(undefined);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const qCat = params.get("category");
    const qState = params.get("state");
    const qSize = params.get("size");
    const qMat = params.get("material");
    const qLow = params.get("low");
    const qHigh = params.get("high");
    const qLoc = params.get("location");
    const qType = params.get("type") as ClassifiedAdType | null;

    if (qType && ["contractor_service", "job_request", "materials"].includes(qType)) {
      setAdType(qType);
    }
    const matchedCalc = qCat ? getCalculatorBySlug(qCat) : undefined;
    if (matchedCalc) setCategorySlug(matchedCalc.slug);
    if (qState && US_STATES.some((s) => s.slug === qState)) setStateSlug(qState);
    if (qLow) setPriceMin(qLow);
    if (qHigh) setPriceMax(qHigh);

    if (matchedCalc && qSize && qMat && qLow && qHigh) {
      const lowNum = Number(qLow) || 0;
      const highNum = Number(qHigh) || 0;
      setSnapshot({
        calculatorSlug: matchedCalc.slug,
        calculatorTitle: matchedCalc.title,
        sizeLabel: qSize,
        materialLabel: qMat,
        estimatedLow: lowNum,
        estimatedHigh: highNum,
        locationLabel: qLoc || "US Baseline",
      });
      setTitle(`Seeking 3 Written Quotes: ${qSize} ${qMat} (${matchedCalc.shortTitle})`);
      setDescription(
        `Pre-calculated via Arenzovia 2027 ${matchedCalc.shortTitle} Cost Calculator (${qSize}, ${qMat}, target range ${formatCurrency(lowNum)}–${formatCurrency(highNum)}). Looking for licensed and insured local contractors to inspect and provide itemized written bids.`
      );
    }
  }, []);

  async function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).slice(0, 4 - images.length);
    if (files.length === 0) return;
    setUploadingPhoto(true);
    try {
      const uploaded = await Promise.all(files.map((f) => uploadListingPhoto(f)));
      setImages((prev) => [...prev, ...uploaded].slice(0, 4));
    } finally {
      setUploadingPhoto(false);
      e.target.value = "";
    }
  }

  function goNext() {
    setStepError("");
    if (step === 2 && (!title.trim() || !description.trim())) {
      setStepError("Please enter a headline and project description before continuing.");
      return;
    }
    if (step === 3 && !city.trim()) {
      setStepError("Please enter your city or metro area before continuing.");
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStepError("");
    if (!contactName.trim() || !contactEmail.trim()) {
      setStepError("Please enter your name and contact email to submit.");
      return;
    }
    const created = submitClassifiedListing({
      adType,
      categorySlug,
      stateSlug,
      city: city.trim(),
      zipCode: zipCode.trim() || undefined,
      serviceRadiusMiles: adType === "contractor_service" ? serviceRadiusMiles : undefined,
      openThisWeek: adType === "contractor_service" ? openThisWeek : undefined,
      title: title.trim(),
      description: description.trim(),
      priceMin: Math.max(0, Number(priceMin) || 0),
      priceMax: Math.max(Number(priceMin) || 0, Number(priceMax) || 0),
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim() || undefined,
      licenseNumber: adType === "contractor_service" ? licenseNumber.trim() || undefined : undefined,
      licenseDocUrl: adType === "contractor_service" ? licenseDocUrl || undefined : undefined,
      beforeAfter:
        adType === "contractor_service" && beforeImage && afterImage
          ? { beforeImage, afterImage }
          : undefined,
      isFeatured: requestFeatured,
      images: images.length > 0 ? images : undefined,
      calculatorSnapshot: snapshot,
    });
    setSubmittedId(created.id);
  }

  if (submittedId) {
    return (
      <div className="rounded-xs border border-[#111827] border-t-[3px] border-t-[#C84B17] bg-white p-8">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C84B17]">
          Submitted to Moderation Queue
        </span>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-[#111827]">
          Your Classified Ad Is Pending Review
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
          Reference ID: <strong className="text-[#111827]">{submittedId}</strong>. Every new listing
          passes moderation review before publishing and remains active for 45 days.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/classifieds/admin/"
            className="rounded-xs bg-[#111827] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#C84B17]"
          >
            Review in Moderation Queue
          </Link>
          <Link
            href="/classifieds/"
            className="rounded-xs border border-[#D8D3C8] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#111827] hover:border-[#111827]"
          >
            Back to Classifieds Board
          </Link>
        </div>
      </div>
    );
  }

  const progressPct = (step / 4) * 100;

  return (
    <div className="rounded-xs border border-[#E2DDD5] bg-white">
      {/* Top Progress Bar & Step Rail */}
      <div className="border-b border-[#EAE6DD] bg-[#FAF8F5] px-6 pt-5">
        <div className="grid grid-cols-2 gap-3 pb-4 sm:grid-cols-4">
          {STEPS.map((s) => {
            const active = step === s.num;
            const done = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  if (s.num < step) setStep(s.num);
                }}
                className={`text-left transition-colors ${
                  s.num < step ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <span
                  className={`block text-[10px] font-bold uppercase tracking-[0.14em] ${
                    active ? "text-[#C84B17]" : done ? "text-[#111827]" : "text-[#9CA3AF]"
                  }`}
                >
                  Step 0{s.num}
                </span>
                <span
                  className={`mt-0.5 block text-xs font-bold ${
                    active || done ? "text-[#111827]" : "text-[#9CA3AF]"
                  }`}
                >
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
        <div className="h-[2px] w-full bg-[#E2DDD5]">
          <div
            className="h-full bg-[#C84B17] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8">
        {snapshot && (
          <div className="mb-6 border-l-2 border-[#111827] bg-[#FAF8F5] px-4 py-3 text-xs text-[#111827]">
            <strong className="block font-bold">Pre-Filled from Your 2027 Estimate</strong>
            <span>
              {snapshot.sizeLabel} · {snapshot.materialLabel} · {snapshot.locationLabel} (
              {formatCurrency(snapshot.estimatedLow)} – {formatCurrency(snapshot.estimatedHigh)})
            </span>
          </div>
        )}

        {stepError && (
          <div className="mb-6 border-l-2 border-[#B91C1C] bg-[#FEF2F2] px-4 py-3 text-xs font-semibold text-[#B91C1C]">
            {stepError}
          </div>
        )}

        {/* STEP 1: TYPE & CATEGORY */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                01. What are you posting?
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    {
                      id: "job_request",
                      label: "Homeowner Job Request",
                      desc: "Post your project & budget to get 3 written quotes from local pros.",
                    },
                    {
                      id: "contractor_service",
                      label: "Contractor Service Ad",
                      desc: "Advertise your licensed home repair or remodeling business.",
                    },
                    {
                      id: "materials",
                      label: "Surplus Materials",
                      desc: "Sell leftover flooring, tile, lumber, windows, or tools locally.",
                    },
                  ] as const
                ).map((option) => {
                  const active = adType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setAdType(option.id)}
                      className={`rounded-xs border p-5 text-left transition-colors ${
                        active
                          ? "border-[#111827] bg-[#111827] text-white"
                          : "border-[#D8D3C8] bg-[#FAF8F5] text-[#111827] hover:border-[#111827]"
                      }`}
                    >
                      <span className="block text-sm font-bold">{option.label}</span>
                      <span
                        className={`mt-1.5 block text-xs leading-relaxed ${
                          active ? "text-[#D1D5DB]" : "text-[#6B7280]"
                        }`}
                      >
                        {option.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#111827]">
                Project Category
              </label>
              <select
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-3 text-sm font-semibold text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              >
                {ALL_CALCULATORS.map((calc) => (
                  <option key={calc.slug} value={calc.slug}>
                    {calc.shortTitle} ({calc.category})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* STEP 2: DETAILS & PHOTOS */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#111827]">
              02. Describe your listing &amp; add photos
            </h2>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                Headline
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., 2,000 sq ft Architectural Shingle Roof Replacement"
                className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-3 text-sm font-semibold text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                Scope, Materials &amp; Timeline Details
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Include square footage, material grade, timeline, and permit or pickup notes..."
                className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                Product or Project Photos (Optional · Up to 4)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={images.length >= 4 || uploadingPhoto}
                onChange={handlePhotoChange}
                className="block w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#374151] file:mr-3 file:rounded-xs file:border-0 file:bg-[#111827] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white"
              />
              {uploadingPhoto && (
                <p className="mt-1.5 text-xs text-[#6B7280]">Optimizing photos...</p>
              )}
              {images.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {images.map((src, idx) => (
                    <div key={idx} className="relative border border-[#E2DDD5]">
                      <img
                        src={src}
                        alt={`Upload ${idx + 1}`}
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                        className="absolute right-1 top-1 bg-[#111827] px-1.5 py-0.5 text-[10px] font-bold text-white"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {adType === "contractor_service" && (
              <div className="grid gap-3 border border-[#E2DDD5] bg-[#FAF8F5] p-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#4B5563]">
                    Before Photo (Optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (f) setBeforeImage(await uploadListingPhoto(f));
                    }}
                    className="block w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#4B5563]">
                    After Photo (Optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (f) setAfterImage(await uploadListingPhoto(f));
                    }}
                    className="block w-full rounded-xs border border-[#D8D3C8] bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: BUDGET & LOCATION */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#111827]">
              03. Set your price range &amp; US location
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                  Min Budget / Price (USD)
                </label>
                <input
                  type="number"
                  min={0}
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-2.5 text-sm font-bold text-[#111827] tabular-nums focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                  Max Budget / Price (USD)
                </label>
                <input
                  type="number"
                  min={0}
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-2.5 text-sm font-bold text-[#111827] tabular-nums focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                  US State
                </label>
                <select
                  value={stateSlug}
                  onChange={(e) => setStateSlug(e.target.value)}
                  className="w-full rounded-xs border border-[#D8D3C8] bg-white px-3 py-2.5 text-sm text-[#111827]"
                >
                  {US_STATES.map((st) => (
                    <option key={st.slug} value={st.slug}>
                      {st.name} ({st.abbr})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                  City / Metro
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Dallas"
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                  US ZIP Code
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="e.g., 75201"
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {adType === "contractor_service" && (
              <div className="flex flex-wrap items-center justify-between gap-4 border border-[#E2DDD5] bg-[#FAF8F5] p-4">
                <div className="flex items-center gap-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#111827]">
                    Service Radius:
                  </label>
                  <select
                    value={serviceRadiusMiles}
                    onChange={(e) => setServiceRadiusMiles(Number(e.target.value))}
                    className="rounded-xs border border-[#D8D3C8] bg-white px-3 py-1.5 text-xs font-bold"
                  >
                    <option value={25}>25 miles</option>
                    <option value={50}>50 miles</option>
                    <option value={100}>100 miles</option>
                  </select>
                </div>
                <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-[#111827]">
                  <input
                    type="checkbox"
                    checked={openThisWeek}
                    onChange={(e) => setOpenThisWeek(e.target.checked)}
                    className="h-4 w-4 accent-[#111827]"
                  />
                  Flag crew as OPEN THIS WEEK
                </label>
              </div>
            )}
          </div>
        )}

        {/* STEP 4: CONTACT & PUBLISH */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="font-display text-xl font-bold text-[#111827]">
              04. Contact details &amp; submit
            </h2>

            {/* Quick Summary Strip */}
            <div className="border border-[#E2DDD5] bg-[#FAF8F5] p-4 text-xs text-[#374151]">
              <strong className="block text-sm font-bold text-[#111827]">{title || "Untitled Listing"}</strong>
              <span className="mt-1 block">
                {city}, {getStateBySlug(stateSlug)?.abbr} {zipCode} ·{" "}
                {formatCurrency(Number(priceMin) || 0)} – {formatCurrency(Number(priceMax) || 0)} ·{" "}
                {images.length} photo(s)
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                  {adType === "contractor_service" ? "Business Name" : "Your Name"}
                </label>
                <input
                  required
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder={adType === "contractor_service" ? "e.g., Summit Roofing LLC" : "e.g., J. Miller"}
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                  Contact Email
                </label>
                <input
                  required
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="(555) 123-4567"
                  className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#111827] focus:border-[#111827] focus:bg-white focus:outline-none"
                />
              </div>
              {adType === "contractor_service" && (
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                    State License # (Optional)
                  </label>
                  <input
                    type="text"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    placeholder="e.g., TX-GC-12345"
                    className="w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#111827]"
                  />
                </div>
              )}
            </div>

            {adType === "contractor_service" && (
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-[#111827]">
                  License / COI Document (Optional · Private to Moderators)
                </label>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (f) setLicenseDocUrl(await uploadListingPhoto(f));
                  }}
                  className="block w-full rounded-xs border border-[#D8D3C8] bg-[#FAF8F5] px-3 py-2 text-xs"
                />
                {licenseDocUrl && (
                  <span className="mt-1 block text-xs font-semibold text-[#1B5E4A]">
                    Verification document attached.
                  </span>
                )}
              </div>
            )}

            <label className="flex cursor-pointer items-start gap-3 border border-[#E2DDD5] bg-[#FAF8F5] p-4 text-xs">
              <input
                type="checkbox"
                checked={requestFeatured}
                onChange={(e) => setRequestFeatured(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#C84B17]"
              />
              <span>
                <strong className="block font-bold text-[#111827]">
                  Request Featured Placement ($29/mo — Pinned Top + Matching Calculators)
                </strong>
                Standard 45-day listings are completely free.
              </span>
            </label>
          </div>
        )}

        {/* Wizard Footer Navigation */}
        <div className="mt-8 flex items-center justify-between border-t border-[#EAE6DD] pt-5">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setStepError("");
                setStep((s) => Math.max(1, s - 1));
              }}
              className="rounded-xs border border-[#D8D3C8] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#111827] hover:border-[#111827]"
            >
              Back
            </button>
          ) : (
            <span className="text-xs text-[#6B7280]">Free 45-day moderated listing</span>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={goNext}
              className="rounded-xs bg-[#111827] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#C84B17]"
            >
              Continue to Step 0{step + 1}
            </button>
          ) : (
            <button
              type="submit"
              className="rounded-xs bg-[#C84B17] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A93D10]"
            >
              Submit Classified for Review
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

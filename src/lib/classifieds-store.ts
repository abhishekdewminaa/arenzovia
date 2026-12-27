"use client";

import { SEED_CLASSIFIEDS } from "@/data/seed-classifieds";
import { getSupabaseClient } from "@/lib/supabase";
import {
  ClassifiedInquiry,
  ClassifiedListing,
  ClassifiedStatus,
  JobAlertSubscription,
  ListingReport,
  QuoteBroadcast,
} from "@/types/classifieds";

const LISTINGS_STORAGE_KEY = "arenzovia_classifieds_v2";
const INQUIRIES_STORAGE_KEY = "arenzovia_inquiries_v2";
const BOOKMARKS_STORAGE_KEY = "arenzovia_bookmarks_v1";
const REPORTS_STORAGE_KEY = "arenzovia_reports_v1";
const JOB_ALERTS_STORAGE_KEY = "arenzovia_job_alerts_v1";
const BROADCASTS_STORAGE_KEY = "arenzovia_quote_broadcasts_v1";

export async function uploadListingPhoto(file: File): Promise<string> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const ext = file.name.split(".").pop() || "jpg";
    const filePath = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from("listing-photos").upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });
    if (!error) {
      const { data } = supabase.storage.from("listing-photos").getPublicUrl(filePath);
      if (data?.publicUrl) return data.publicUrl;
    }
  }

  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read photo"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result));
      img.onload = () => {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function loadClassifieds(): ClassifiedListing[] {
  if (typeof window === "undefined") return SEED_CLASSIFIEDS;
  try {
    const raw = window.localStorage.getItem(LISTINGS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(LISTINGS_STORAGE_KEY, JSON.stringify(SEED_CLASSIFIEDS));
      return SEED_CLASSIFIEDS;
    }
    const parsed = JSON.parse(raw) as ClassifiedListing[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_CLASSIFIEDS;
  } catch {
    return SEED_CLASSIFIEDS;
  }
}

export function saveClassifieds(listings: ClassifiedListing[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LISTINGS_STORAGE_KEY, JSON.stringify(listings));
  } catch {
    // Ignore storage quota errors
  }
}

export function submitClassifiedListing(
  input: Omit<ClassifiedListing, "id" | "status" | "createdAt" | "expiresAt" | "isVerifiedPro">
): ClassifiedListing {
  const now = new Date();
  const expires = new Date(now.getTime() + 45 * 24 * 60 * 60 * 1000);
  const newListing: ClassifiedListing = {
    ...input,
    id: `cls-usr-${Date.now().toString(36)}`,
    status: "pending",
    isVerifiedPro: false,
    viewsCount: 1,
    inquiriesCount: 0,
    createdAt: now.toISOString().slice(0, 10),
    expiresAt: expires.toISOString().slice(0, 10),
  };

  const supabase = getSupabaseClient();
  if (supabase) {
    supabase
      .from("listings")
      .insert({
        ad_type: newListing.adType,
        category_slug: newListing.categorySlug,
        state_slug: newListing.stateSlug,
        city: newListing.city,
        zip_code: newListing.zipCode ?? null,
        service_radius_miles: newListing.serviceRadiusMiles ?? 50,
        title: newListing.title,
        description: newListing.description,
        price_min: newListing.priceMin,
        price_max: newListing.priceMax,
        contact_name: newListing.contactName,
        contact_email: newListing.contactEmail,
        contact_phone: newListing.contactPhone ?? null,
        license_number: newListing.licenseNumber ?? null,
        license_doc_url: newListing.licenseDocUrl ?? null,
        open_this_week: Boolean(newListing.openThisWeek),
        calculator_snapshot: newListing.calculatorSnapshot ?? null,
        is_featured: newListing.isFeatured,
        status: "pending",
      })
      .then(() => undefined);
  }

  const current = loadClassifieds();
  saveClassifieds([newListing, ...current]);
  return newListing;
}

export function updateClassifiedStatus(
  id: string,
  status: ClassifiedStatus
): ClassifiedListing[] {
  const updated = loadClassifieds().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  saveClassifieds(updated);
  return updated;
}

export function toggleClassifiedFeatured(id: string): ClassifiedListing[] {
  const updated = loadClassifieds().map((item) =>
    item.id === id ? { ...item, isFeatured: !item.isFeatured } : item
  );
  saveClassifieds(updated);
  return updated;
}

export function toggleClassifiedVerified(id: string): ClassifiedListing[] {
  const updated = loadClassifieds().map((item) =>
    item.id === id ? { ...item, isVerifiedPro: !item.isVerifiedPro } : item
  );
  saveClassifieds(updated);
  return updated;
}

export function updateSellerListing(
  id: string,
  patch: Partial<Pick<ClassifiedListing, "priceMin" | "priceMax" | "isSold" | "openThisWeek" | "expiresAt" | "priceReduced">>
): ClassifiedListing[] {
  const updated = loadClassifieds().map((item) => {
    if (item.id !== id) return item;
    const lowered =
      typeof patch.priceMin === "number" && patch.priceMin < item.priceMin
        ? true
        : item.priceReduced;
    return { ...item, ...patch, priceReduced: patch.priceReduced ?? lowered };
  });
  saveClassifieds(updated);
  return updated;
}

export function incrementListingView(id: string): void {
  const updated = loadClassifieds().map((item) =>
    item.id === id ? { ...item, viewsCount: (item.viewsCount ?? 0) + 1 } : item
  );
  saveClassifieds(updated);
}

// Bookmarks / Saved Listings
export function loadBookmarks(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function toggleBookmark(listingId: string): string[] {
  const current = loadBookmarks();
  const next = current.includes(listingId)
    ? current.filter((id) => id !== listingId)
    : [listingId, ...current];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

// Inquiries + Optional Resend Edge Function Trigger
export function saveInquiry(
  input: Omit<ClassifiedInquiry, "id" | "createdAt">,
  recipientEmail?: string,
  listingTitle?: string
): ClassifiedInquiry {
  const record: ClassifiedInquiry = {
    ...input,
    id: `inq-${Date.now().toString(36)}`,
    createdAt: new Date().toISOString(),
  };

  // Increment inquiry counter on listing
  const nextListings = loadClassifieds().map((item) =>
    item.id === input.listingId
      ? { ...item, inquiriesCount: (item.inquiriesCount ?? 0) + 1 }
      : item
  );
  saveClassifieds(nextListings);

  const supabase = getSupabaseClient();
  if (supabase) {
    supabase
      .from("inquiries")
      .insert({
        listing_id: record.listingId,
        sender_name: record.senderName,
        sender_email: record.senderEmail,
        sender_phone: record.senderPhone ?? null,
        message: record.message,
      })
      .then(() => undefined);

    if (recipientEmail && listingTitle) {
      supabase.functions
        .invoke("send-inquiry-email", {
          body: {
            to: recipientEmail,
            subject: `New Arenzovia Inquiry: ${listingTitle}`,
            html: `<p><strong>From:</strong> ${record.senderName} (${record.senderEmail})</p><p>${record.message}</p>`,
          },
        })
        .then(() => undefined);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
      const list = raw ? (JSON.parse(raw) as ClassifiedInquiry[]) : [];
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify([record, ...list]));
    } catch {
      // Ignore storage errors
    }
  }
  return record;
}

// Report / Flag Scam Ads
export function loadReports(): ListingReport[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(REPORTS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ListingReport[]) : [];
  } catch {
    return [];
  }
}

export function submitListingReport(
  listingId: string,
  listingTitle: string,
  reason: string,
  note?: string
): ListingReport {
  const report: ListingReport = {
    id: `rep-${Date.now().toString(36)}`,
    listingId,
    listingTitle,
    reason,
    note,
    createdAt: new Date().toISOString().slice(0, 10),
    resolved: false,
  };
  const next = [report, ...loadReports()];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(next));
  }
  return report;
}

export function resolveReport(reportId: string): ListingReport[] {
  const next = loadReports().map((r) => (r.id === reportId ? { ...r, resolved: true } : r));
  if (typeof window !== "undefined") {
    window.localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(next));
  }
  return next;
}

// Job-Alert Subscriptions for Contractors
export function subscribeJobAlert(
  email: string,
  categorySlug: string,
  stateSlug: string
): JobAlertSubscription {
  const sub: JobAlertSubscription = {
    id: `sub-${Date.now().toString(36)}`,
    email: email.trim(),
    categorySlug,
    stateSlug,
    createdAt: new Date().toISOString().slice(0, 10),
  };
  const supabase = getSupabaseClient();
  if (supabase) {
    supabase
      .from("job_alert_subscriptions")
      .insert({ email: sub.email, category_slug: categorySlug, state_slug: stateSlug })
      .then(() => undefined);
  }
  if (typeof window !== "undefined") {
    const raw = window.localStorage.getItem(JOB_ALERTS_STORAGE_KEY);
    const list = raw ? (JSON.parse(raw) as JobAlertSubscription[]) : [];
    window.localStorage.setItem(JOB_ALERTS_STORAGE_KEY, JSON.stringify([sub, ...list]));
  }
  return sub;
}

// 1-Click "Get 3 Local Quotes" Broadcast
export function broadcastQuoteRequest(
  input: Omit<QuoteBroadcast, "id" | "createdAt" | "routedToNames">
): QuoteBroadcast {
  const listings = loadClassifieds().filter(
    (l) => l.status === "approved" && l.adType === "contractor_service" && !l.isSold
  );
  const exact = listings.filter(
    (l) => l.categorySlug === input.categorySlug && l.stateSlug === input.stateSlug
  );
  const stateMatches = listings.filter((l) => l.stateSlug === input.stateSlug);
  const catMatches = listings.filter((l) => l.categorySlug === input.categorySlug);
  const chosen = [...exact, ...stateMatches, ...catMatches, ...listings]
    .filter((v, i, arr) => arr.findIndex((x) => x.id === v.id) === i)
    .slice(0, 3);

  const record: QuoteBroadcast = {
    ...input,
    id: `qb-${Date.now().toString(36)}`,
    routedToNames: chosen.map((c) => `${c.contactName} (${c.city})`),
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const raw = window.localStorage.getItem(BROADCASTS_STORAGE_KEY);
    const list = raw ? (JSON.parse(raw) as QuoteBroadcast[]) : [];
    window.localStorage.setItem(BROADCASTS_STORAGE_KEY, JSON.stringify([record, ...list]));
  }
  return record;
}

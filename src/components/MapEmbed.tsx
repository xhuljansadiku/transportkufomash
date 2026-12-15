"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { useState } from "react";
import { site } from "@/config/site";

type Labels = { show: string; notice: string; open: string };

// Google Maps is only loaded after an explicit click, so no third-party
// cookies are set before the visitor chooses to see the map.
export function MapEmbed({ labels }: { labels: Labels }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-navy-900/10 bg-ivory-200 sm:aspect-[16/9]">
      {show ? (
        <iframe
          src={site.mapsEmbed}
          title={`${site.address.street}, ${site.address.city}`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <MapGrid />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-navy-800 text-white shadow-lift">
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="relative font-sans text-xl font-semibold text-navy-900">
            {site.address.street}, {site.address.postalCode} {site.address.city}
          </p>
          <div className="relative flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setShow(true)} className="btn-primary !py-2.5">
              {labels.show}
            </button>
            <a href={site.mapsUrl} target="_blank" aria-describedby="new-tab-note" rel="noopener noreferrer" className="btn-outline !py-2.5">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              {labels.open}
            </a>
          </div>
          <p className="relative text-xs text-ink-muted">{labels.notice}</p>
        </div>
      )}
    </div>
  );
}

function MapGrid() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-navy-900/[0.06]" preserveAspectRatio="none">
      <defs>
        <pattern id="map-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M36 0H0v36" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#map-grid)" />
      <path d="M-20 260 C 180 200, 260 320, 520 210 S 900 150, 1400 260" fill="none" stroke="currentColor" strokeWidth="14" />
      <path d="M300 -20 C 330 160, 250 300, 340 700" fill="none" stroke="currentColor" strokeWidth="10" />
    </svg>
  );
}

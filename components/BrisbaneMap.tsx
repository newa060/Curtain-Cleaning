"use client";

import React from "react";
import { ExternalLink, MapPin, CheckCircle2 } from "lucide-react";

interface BrisbaneMapProps {
  className?: string;
  showCardHeader?: boolean;
  showSuburbsList?: boolean;
  /** Aspect ratio expressed as a padding-bottom % string, e.g. "50%" = 2:1, "56.25%" = 16:9 */
  aspectRatio?: string;
}

export default function BrisbaneMap({
  className = "",
  showCardHeader = false,
  showSuburbsList = false,
  aspectRatio = "50%",
}: BrisbaneMapProps) {
  const mapSearchUrl =
    "https://www.google.com/maps/search/?api=1&query=Brisbane+QLD+Australia";

  const embedMapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d453478.2127083049!2d152.7132225!3d-27.3818625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b915a155f58693d%3A0xe00e5e0d297a8e7e!2sBrisbane%20QLD%2C%20Australia!5e0!3m2!1sen!2sau!4v1710000000000!5m2!1sen!2sau";

  return (
    <div
      className={`w-full overflow-hidden rounded-3xl border border-primary/15 bg-white shadow-stitch ${className}`}
    >
      {showCardHeader && (
        <div className="p-5 border-b border-primary/10 bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                SERVICE COVERAGE AREA
              </span>
            </div>
            <h3 className="font-headline text-xl font-bold text-primary mt-1">
              Greater Brisbane &amp; Surrounds Coverage Map
            </h3>
          </div>
          <a
            href={mapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-primary/20 text-primary text-xs font-bold hover:bg-primary hover:text-white shadow-sm transition-all shrink-0 w-fit"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/*
        Aspect-ratio container: padding-bottom drives height so the iframe
        fills 100% width × proportional height on every screen size.
        The iframe is absolutely positioned to fill the parent.
      */}
      <div className="relative w-full" style={{ paddingBottom: aspectRatio }}>
        {/* "Open in Maps" button */}
        <a
          href={mapSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/95 backdrop-blur-md text-primary text-xs font-bold shadow-md hover:bg-white border border-primary/15 transition-all hover:text-secondary group"
        >
          <span>Open in Maps</span>
          <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </a>

        <iframe
          src={embedMapUrl}
          title="Brisbane Coverage Map"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />

        {/* Legend pill */}
        <div className="absolute bottom-4 right-4 z-10 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-primary/15 shadow-sm text-[11px] text-primary font-bold">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-red-600 inline-block" />
          <span>Brisbane Boundary &amp; Surrounds</span>
        </div>
      </div>

      {showSuburbsList && (
        <div className="p-5 bg-surface border-t border-primary/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-primary flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-secondary" />
              Full Service Region:
            </span>
            <span className="text-[11px] text-on-surface-variant font-medium">
              Greater Brisbane, Moreton Bay, Ipswich &amp; Gold Coast
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              "Brisbane CBD",
              "Brisbane Western Suburbs",
              "Brisbane Southside",
              "Redcliffe",
              "Ipswich",
              "Wynnum",
              "Caboolture",
              "Gold Coast",
            ].map((loc, i) => (
              <div key={i} className="flex items-center gap-1.5 text-on-surface font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span>{loc}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

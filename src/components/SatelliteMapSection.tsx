import { useState } from 'react';
import { Navigation, Copy, Check, ExternalLink, MapPin } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

interface SatelliteMapSectionProps {
  variant?: 'strip' | 'full';
  heading?: string;
  subheading?: string;
}

export function SatelliteMapSection({
  variant = 'strip',
  heading = 'Visit Sanjeev Pharma & Hospital',
  subheading = 'Satellite view zoomed in on our Chirki, Giridih location for quick navigation.',
}: SatelliteMapSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCoords = async () => {
    try {
      await navigator.clipboard.writeText(HOSPITAL_INFO.coordinates.label);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (variant === 'full') {
    return (
      <section aria-label="Hospital Satellite Location Map" className="w-full">
        <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                {heading}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {HOSPITAL_INFO.address} · Satellite Zoom (20x) ·{' '}
                <span className="font-mono text-xs tabular-nums">
                  {HOSPITAL_INFO.coordinates.label}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyCoords}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-teal-600 dark:hover:border-teal-400 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Coordinates</span>
                  </>
                )}
              </button>
              <a
                href={HOSPITAL_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] bg-slate-200 dark:bg-slate-900">
            <iframe
              title="Sanjeev Pharma & Hospital Satellite Map View"
              src={HOSPITAL_INFO.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Hospital Location Strip"
      className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E171B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Info card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F6F9F9] dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div>
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-2">
                Exact Hospital Location · Satellite View
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                {heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {subheading}
              </p>

              <dl className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-4 w-4 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-slate-900 dark:text-slate-100">
                      Address
                    </dt>
                    <dd className="text-slate-600 dark:text-slate-300">
                      {HOSPITAL_INFO.address}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4 pl-7">
                  <div>
                    <dt className="font-semibold text-slate-900 dark:text-slate-100">
                      GPS Coordinates
                    </dt>
                    <dd className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums mt-0.5">
                      {HOSPITAL_INFO.coordinates.label}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCoords}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={HOSPITAL_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={HOSPITAL_INFO.viewOnMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-teal-600 dark:hover:border-teal-400 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <span>Open Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Satellite Map Embed */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-900 min-h-[300px] lg:min-h-full">
            <iframe
              title="Sanjeev Pharma & Hospital Satellite View in Chirki, Giridih"
              src={HOSPITAL_INFO.mapEmbedUrl}
              className="w-full h-full min-h-[320px] border-0 block"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

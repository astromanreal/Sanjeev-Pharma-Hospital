import { PhoneCall, MapPin, Clock, Navigation, Plus } from 'lucide-react';
import { HOSPITAL_INFO, type PageRoute } from '../data/hospitalData';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const quickLinks: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: '/' },
    { label: 'Departments & Services', route: '/departments' },
    { label: 'Doctors & Team', route: '/doctors' },
    { label: 'Sanjeev Pharma', route: '/pharmacy' },
    { label: 'Contact & Directions', route: '/contact' },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Hospital Brand & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500 text-slate-950 shrink-0">
                <Plus className="h-5 w-5 stroke-[2.75]" aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                {HOSPITAL_INFO.name}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {HOSPITAL_INFO.category} serving families across Chirki, Giridih, and
              neighboring communities in Jharkhand with dedicated doctors, diagnostics,
              and round-the-clock pharmacy access.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 tabular-nums">
              <MapPin className="h-3.5 w-3.5 text-teal-400 shrink-0" aria-hidden="true" />
              <span>{HOSPITAL_INFO.coordinates.label}</span>
            </div>
          </div>

          {/* Quick Page Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-slate-400 hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Timings & Services */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Care Hours</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-teal-400 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-slate-200 font-medium">Emergency & Pharmacy</span>
                  <span className="text-xs">Open 24 Hours · All Days</span>
                </div>
              </li>
              <li className="pl-6">
                <span className="block text-slate-200 font-medium">General OPD</span>
                <span className="text-xs">{HOSPITAL_INFO.opdHours}</span>
              </li>
            </ul>
          </div>

          {/* Emergency & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Emergency & Location</h3>
            <p className="text-sm text-slate-400 mb-3">{HOSPITAL_INFO.address}</p>
            <p className="font-mono text-xs text-slate-300 mb-4 tabular-nums">
              {HOSPITAL_INFO.phoneDisplay}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold whitespace-nowrap transition-colors"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Emergency</span>
              </a>
              <a
                href={HOSPITAL_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-slate-700 hover:border-teal-400 text-slate-200 text-xs font-medium whitespace-nowrap transition-colors"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {HOSPITAL_INFO.name}. Chirki, Giridih, Jharkhand
            825108.
          </p>
          <p>Hospital contact placeholders can be updated directly before launch.</p>
        </div>
      </div>
    </footer>
  );
}

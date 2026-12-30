import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, PhoneCall } from 'lucide-react';
import {
  ASSETS,
  DEPARTMENTS,
  FACILITIES,
  HOSPITAL_INFO,
  type PageRoute,
} from '../data/hospitalData';
import { SafeImage } from '../components/SafeImage';

interface DepartmentsPageProps {
  onNavigate: (route: PageRoute, hash?: string, preselect?: { department?: string }) => void;
}

const FILTERS = ['All', 'Primary Care', 'Specialized', 'Urgent & Lab'] as const;
type FilterOption = (typeof FILTERS)[number];

export function DepartmentsPage({ onNavigate }: DepartmentsPageProps) {
  const [filter, setFilter] = useState<FilterOption>('All');

  const visibleDepartments =
    filter === 'All'
      ? DEPARTMENTS
      : DEPARTMENTS.filter((dept) => dept.category === filter);

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14 lg:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-400 mb-3">
              Departments &amp; Clinical Services
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.12]">
              Comprehensive Care Across Key Specialties
            </h1>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Every department works directly alongside our diagnostics laboratory
              and 24/7 in-house Sanjeev Pharma store so patients receive timely
              treatment in one location.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter departments by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 self-start"
          >
            {FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    active
                      ? 'bg-white dark:bg-[#16242A] text-teal-800 dark:text-teal-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Departments Visual Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleDepartments.map((dept) => (
            <article
              key={dept.id}
              className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {dept.image && (
                  <div className="h-44 bg-slate-100 dark:bg-slate-900 overflow-hidden">
                    <SafeImage
                      src={dept.image}
                      alt={`${dept.name} facility`}
                      fallbackTitle={dept.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <p
                    className={`text-xs font-medium mb-2 tabular-nums ${
                      dept.isUrgent
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-teal-700 dark:text-teal-400'
                    }`}
                  >
                    {dept.code} · {dept.category}
                  </p>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                    {dept.name}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {dept.fullDesc}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-200 mb-2.5">
                      Available Treatments
                    </h3>
                    <ul className="space-y-2">
                      {dept.treatments.map((treatment) => (
                        <li
                          key={treatment}
                          className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{treatment}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col gap-3">
                <div className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{dept.opdTiming}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact', 'booking', { department: dept.name })
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {dept.isUrgent && (
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                    >
                      <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dedicated Hospital Facilities Section */}
      <section className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0E171B] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-2">
              Hospital Infrastructure
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Facilities Under One Roof
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Thoughtfully designed outpatient, inpatient, emergency, and diagnostic
              spaces built for clean, reliable patient care in Chirki, Giridih.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Facilities Cards Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FACILITIES.map((facility, idx) => (
                <div
                  key={facility.id}
                  className="bg-[#F6F9F9] dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6"
                >
                  <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-2 tabular-nums">
                    0{idx + 1} · {facility.availability}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Visual Showcase Stack */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex-1 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 min-h-[200px]">
                <SafeImage
                  src={ASSETS.diagnosticsLab}
                  alt="In-house pathology and diagnostic laboratory"
                  fallbackTitle="Pathology & Diagnostics Lab"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 min-h-[200px]">
                <SafeImage
                  src={ASSETS.emergencyBay}
                  alt="Hospital emergency bay and ambulance service"
                  fallbackTitle="24/7 Emergency & Ambulance Bay"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

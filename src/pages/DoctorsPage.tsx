import { useState } from 'react';
import { Calendar, Clock, GraduationCap, Languages } from 'lucide-react';
import { DOCTORS, DEPARTMENTS, type PageRoute } from '../data/hospitalData';
import { SafeImage } from '../components/SafeImage';

interface DoctorsPageProps {
  onNavigate: (
    route: PageRoute,
    hash?: string,
    preselect?: { department?: string; doctor?: string }
  ) => void;
}

export function DoctorsPage({ onNavigate }: DoctorsPageProps) {
  const [selectedDept, setSelectedDept] = useState<string>('all');

  const filteredDoctors =
    selectedDept === 'all'
      ? DOCTORS
      : DOCTORS.filter((doc) => doc.departmentId === selectedDept);

  return (
    <div className="page-enter">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14 lg:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-400 mb-3">
              Doctors &amp; Clinical Team · Editable Profiles
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.12]">
              Dedicated Physicians for Every Family Member
            </h1>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Placeholder doctor profiles, qualifications, and OPD schedules are
              ready to be updated with your confirmed specialist roster before
              launch.
            </p>
          </div>
        </div>

        {/* Interactive Department Filter */}
        <div
          role="tablist"
          aria-label="Filter doctors by specialty"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDept === 'all'}
            onClick={() => setSelectedDept('all')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              selectedDept === 'all'
                ? 'bg-teal-700 dark:bg-teal-500 border-teal-700 dark:border-teal-500 text-white dark:text-slate-950'
                : 'bg-white dark:bg-[#111C21] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-600 dark:hover:border-teal-400'
            }`}
          >
            All Specialties
          </button>
          {DEPARTMENTS.map((dept) => {
            const active = selectedDept === dept.id;
            return (
              <button
                key={dept.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDept(dept.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  active
                    ? 'bg-teal-700 dark:bg-teal-500 border-teal-700 dark:border-teal-500 text-white dark:text-slate-950'
                    : 'bg-white dark:bg-[#111C21] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-600 dark:hover:border-teal-400'
                }`}
              >
                {dept.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Doctors Profile Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <article
              key={doc.id}
              className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Portrait or Editorial Monogram Placeholder */}
                {doc.photo ? (
                  <div className="aspect-[4/4] sm:aspect-[4/3.6] bg-slate-100 dark:bg-slate-900 overflow-hidden">
                    <SafeImage
                      src={doc.photo}
                      alt={`${doc.name}, ${doc.specialization}`}
                      fallbackTitle={doc.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/4] sm:aspect-[4/3.6] bg-gradient-to-br from-teal-900/10 via-slate-100 to-teal-700/10 dark:from-teal-950/60 dark:via-[#122026] dark:to-slate-900 flex flex-col items-center justify-center p-6 text-center border-b border-slate-100 dark:border-slate-800/80">
                    <div className="h-24 w-24 rounded-full bg-white dark:bg-[#0B1215] border border-teal-700/20 dark:border-teal-400/20 flex items-center justify-center shadow-sm">
                      <span className="font-display font-bold text-3xl text-teal-800 dark:text-teal-300 tracking-tight">
                        {doc.initials}
                      </span>
                    </div>
                    <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                      Doctor photo slot · Editable placeholder
                    </p>
                  </div>
                )}

                <div className="p-6">
                  <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-1.5">
                    {doc.role} · {doc.specialization}
                  </p>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                    {doc.name}
                  </h2>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {doc.bio}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                      <GraduationCap
                        className="h-4 w-4 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {doc.qualification} · {doc.experience}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                      <Clock
                        className="h-4 w-4 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">{doc.opdHours}</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                      <Languages
                        className="h-4 w-4 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Languages: {doc.languages}</span>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/contact', 'booking', {
                      department: doc.specialization,
                      doctor: doc.name,
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Consultation</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

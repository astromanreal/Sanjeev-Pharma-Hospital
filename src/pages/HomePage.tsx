import {
  ArrowRight,
  PhoneCall,
  Calendar,
  Ambulance,
  Pill,
  Stethoscope,
  Microscope,
  Quote,
} from 'lucide-react';
import {
  ASSETS,
  DEPARTMENTS,
  DOCTORS,
  HOSPITAL_INFO,
  TESTIMONIALS,
  type PageRoute,
} from '../data/hospitalData';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string, preselect?: { department?: string; doctor?: string }) => void;
}

const HIGHLIGHTS = [
  {
    icon: Ambulance,
    title: '24/7 Emergency',
    detail: 'Round-the-clock triage, oxygen support, wound care, and ambulance coordination.',
    urgent: true,
  },
  {
    icon: Pill,
    title: 'In-House Sanjeev Pharma',
    detail: 'Genuine prescription medicines, first aid, and surgical supplies available day and night.',
  },
  {
    icon: Stethoscope,
    title: 'Experienced Doctors',
    detail: 'Dedicated physicians across General Medicine, Pediatrics, Gynecology, and Orthopedics.',
  },
  {
    icon: Microscope,
    title: 'Modern Diagnostics',
    detail: 'Accurate pathology testing, ECG, digital X-Ray, and ultrasound coordination on-site.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const founder = DOCTORS.find((d) => d.isFounder) || DOCTORS[0];

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-400 mb-4">
              {HOSPITAL_INFO.category} · {HOSPITAL_INFO.cityState}
            </p>
            <h1 className="font-display font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.1] text-[clamp(2.2rem,4vw,3.5rem)] max-w-2xl">
              Compassionate Care &amp; Trusted Pharmacy Under One Roof
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Serving Chirki, Giridih, and nearby communities with dependable
              multi-specialty consultations, modern diagnostics, 24/7 emergency
              readiness, and a fully stocked in-house pharmacy.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/contact', 'booking')}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm sm:text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1215]"
              >
                <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book Appointment</span>
              </button>

              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500 text-white text-sm sm:text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1215]"
              >
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Emergency Call</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">Location</p>
                <p className="text-slate-600 dark:text-slate-400 text-xs mt-0.5">
                  Chirki, Giridih 825108
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">Pharmacy</p>
                <p className="text-slate-600 dark:text-slate-400 text-xs mt-0.5">
                  Open 24/7 In-House
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-semibold text-slate-900 dark:text-slate-100">Emergency Desk</p>
                <p className="font-mono text-xs text-slate-600 dark:text-slate-400 mt-0.5 tabular-nums truncate">
                  {HOSPITAL_INFO.phoneDisplay}
                </p>
              </div>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-900 min-h-[280px] sm:min-h-[380px] lg:min-h-full">
            <SafeImage
              src={ASSETS.heroExterior}
              alt="Sanjeev Pharma & Hospital modern building exterior in Chirki, Giridih"
              fallbackTitle="Sanjeev Pharma & Hospital Campus"
              loading="eager"
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-white">
              <div>
                <p className="font-display font-semibold text-sm sm:text-base">
                  {HOSPITAL_INFO.name}
                </p>
                <p className="text-xs text-slate-200">
                  Chirki, Giridih · Jharkhand 825108
                </p>
              </div>
              <span className="font-mono text-[11px] text-slate-200 tabular-nums">
                {HOSPITAL_INFO.coordinates.label}
              </span>
            </div>
          </div>
        </div>

        {/* Highlights Strip (4-column balanced row below hero split) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col gap-3"
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                    item.urgent
                      ? 'bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400'
                      : 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-base text-slate-900 dark:text-slate-50">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Medical Departments Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-2">
              Medical Specialties
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Featured Departments
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/departments')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>View all departments &amp; facilities</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {DEPARTMENTS.map((dept, index) => {
            const isWideVisual = index === 4 || index === 5;
            return (
              <div
                key={dept.id}
                onClick={() =>
                  onNavigate('/contact', 'booking', { department: dept.name })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('/contact', 'booking', { department: dept.name });
                  }
                }}
                className={`group cursor-pointer bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 hover:border-teal-600/60 dark:hover:border-teal-500/60 rounded-2xl overflow-hidden transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  isWideVisual
                    ? 'lg:col-span-6 grid grid-cols-1 sm:grid-cols-12'
                    : 'lg:col-span-3 p-6 flex flex-col justify-between'
                }`}
              >
                {isWideVisual && dept.image ? (
                  <>
                    <div className="sm:col-span-5 bg-slate-100 dark:bg-slate-900 min-h-[190px] sm:min-h-full overflow-hidden">
                      <SafeImage
                        src={dept.image}
                        alt={`${dept.name} at Sanjeev Pharma & Hospital`}
                        fallbackTitle={dept.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                      <div>
                        <p
                          className={`text-xs font-medium mb-2 tabular-nums ${
                            dept.isUrgent
                              ? 'text-red-600 dark:text-red-400'
                              : 'text-teal-700 dark:text-teal-400'
                          }`}
                        >
                          {dept.code} · {dept.category}
                        </p>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                          {dept.name}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {dept.shortDesc}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500 dark:text-slate-400 truncate">
                          {dept.opdTiming}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400 whitespace-nowrap shrink-0">
                          Book
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-3 tabular-nums">
                        {dept.code} · {dept.category}
                      </p>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                        {dept.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {dept.shortDesc}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-500 dark:text-slate-400 truncate">
                        Book OPD
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-teal-700 dark:text-teal-400 transition-transform group-hover:translate-x-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Founder / Lead Doctor & In-House Pharmacy Split Bento */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Meet the Founder / Lead Doctor */}
          <div className="lg:col-span-7 bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 bg-slate-100 dark:bg-slate-900 min-h-[300px] sm:min-h-full overflow-hidden">
              <SafeImage
                src={founder.photo || ASSETS.founderPortrait}
                alt={founder.name}
                fallbackTitle={founder.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-2">
                  Meet the Founder &amp; Lead Doctor
                </p>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                  {founder.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {founder.qualification} · {founder.specialization}
                </p>
                <p className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  “Our goal in starting Sanjeev Pharma &amp; Hospital in Chirki is
                  simple: every family in our area deserves honest diagnosis,
                  attentive doctors, and genuine 24/7 medicines without having to
                  travel hours for essential care.”
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/doctors')}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap transition-colors"
                >
                  <span>Meet Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Editable profile &amp; photo
                </span>
              </div>
            </div>
          </div>

          {/* Sanjeev Pharma Preview Card */}
          <div className="lg:col-span-5 bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
            <div className="h-48 sm:h-56 bg-slate-100 dark:bg-slate-900 overflow-hidden">
              <SafeImage
                src={ASSETS.pharmacyInterior}
                alt="Sanjeev Pharma 24/7 in-house hospital pharmacy interior"
                fallbackTitle="Sanjeev Pharma Interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-2">
                  In-House Medical Store · Open 24/7
                </p>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                  {HOSPITAL_INFO.pharmacyName}
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Prescription drugs, OTC first-aid essentials, baby and mother care,
                  wellness supplements, and surgical supplies available directly
                  inside the hospital campus.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/pharmacy')}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-teal-600 dark:hover:border-teal-400 text-slate-900 dark:text-slate-100 text-sm font-semibold whitespace-nowrap transition-colors"
                >
                  <span>Explore Pharmacy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/pharmacy', 'inquiry')}
                  className="text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
                >
                  Send prescription
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Testimonials Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-2">
              Community Voices · Editable Placeholders
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Patient Testimonials
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md">
            Sample review slots prepared for verified patient feedback once the
            hospital opens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <Quote
                  className="h-5 w-5 text-teal-600/50 dark:text-teal-400/50 mb-4"
                  aria-hidden="true"
                />
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {review.quote}
                </p>
              </div>
              <footer className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {review.patientName}
                </p>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                  {review.locality} · {review.department}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

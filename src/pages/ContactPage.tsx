import { useState, useEffect, type FormEvent } from 'react';
import {
  MapPin,
  PhoneCall,
  Clock,
  MessageCircle,
  Navigation,
  CheckCircle2,
  X,
  Calendar,
} from 'lucide-react';
import { DEPARTMENTS, HOSPITAL_INFO } from '../data/hospitalData';
import { SatelliteMapSection } from '../components/SatelliteMapSection';

interface AppointmentRecord {
  id: string;
  patientName: string;
  phone: string;
  department: string;
  preferredDate: string;
  message: string;
  createdAt: string;
}

interface ContactPageProps {
  preselectedDepartment?: string;
  preselectedDoctor?: string;
}

const APPOINTMENTS_KEY = 'sanjeev-appointments';

function loadAppointments(): AppointmentRecord[] {
  try {
    const raw = localStorage.getItem(APPOINTMENTS_KEY);
    return raw ? (JSON.parse(raw) as AppointmentRecord[]) : [];
  } catch {
    return [];
  }
}

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split('T')[0];
}

export function ContactPage({
  preselectedDepartment,
  preselectedDoctor,
}: ContactPageProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(
    preselectedDepartment || DEPARTMENTS[0].name
  );
  const [preferredDate, setPreferredDate] = useState(getTodayIso());
  const [message, setMessage] = useState(
    preselectedDoctor ? `Preferred Doctor: ${preselectedDoctor}\n` : ''
  );
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<AppointmentRecord | null>(null);
  const [history, setHistory] = useState<AppointmentRecord[]>(() =>
    loadAppointments()
  );

  useEffect(() => {
    if (preselectedDepartment) {
      setDepartment(preselectedDepartment);
    }
    if (preselectedDoctor) {
      setMessage(`Preferred Doctor: ${preselectedDoctor}\n`);
    }
  }, [preselectedDepartment, preselectedDoctor]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = patientName.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setError('Please enter the patient’s full name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!preferredDate) {
      setError('Please choose a preferred appointment date.');
      return;
    }

    setError(null);
    const record: AppointmentRecord = {
      id: `APT-${Date.now().toString().slice(-6)}`,
      patientName: cleanName,
      phone: cleanPhone,
      department,
      preferredDate,
      message: message.trim(),
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    const updated = [record, ...history].slice(0, 5);
    setHistory(updated);
    try {
      localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setConfirmed(record);
    setPatientName('');
    setPhone('');
    setMessage('');
  };

  const buildWhatsAppBookingUrl = (record: AppointmentRecord) => {
    const text = `Hello Sanjeev Pharma & Hospital, appointment request [${record.id}]:\nPatient: ${record.patientName}\nPhone: ${record.phone}\nDepartment: ${record.department}\nPreferred Date: ${record.preferredDate}${
      record.message ? `\nNote: ${record.message}` : ''
    }`;
    return `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const whatsappDirectUrl = `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Sanjeev Pharma & Hospital, I would like to inquire about an appointment or pharmacy availability.'
  )}`;

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14 lg:pb-10">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-400 mb-3">
            Contact, Appointments &amp; Directions
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.12]">
            Reach Sanjeev Pharma &amp; Hospital
          </h1>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Book an outpatient consultation, call our 24/7 emergency desk, or
            navigate directly to our campus in Chirki, Giridih using the live
            satellite view below.
          </p>
        </div>
      </section>

      {/* Contact Details Grid + Booking Form */}
      <section
        id="booking"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 shrink-0">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-base text-slate-900 dark:text-slate-50">
                    Hospital &amp; Pharmacy Address
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {HOSPITAL_INFO.address}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Coordinates: {HOSPITAL_INFO.coordinates.label}
                  </p>
                  <a
                    href={HOSPITAL_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 shrink-0">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-display font-bold text-base text-slate-900 dark:text-slate-50">
                    Phone &amp; Emergency Desk
                  </h2>
                  <p className="mt-1 font-mono text-xs sm:text-sm text-slate-700 dark:text-slate-200 tabular-nums">
                    {HOSPITAL_INFO.phoneDisplay}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    24/7 Emergency &amp; Pharmacy Desk (Editable placeholder)
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                    >
                      <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-teal-600 dark:hover:border-teal-400 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 shrink-0">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-base text-slate-900 dark:text-slate-50">
                    OPD &amp; Pharmacy Hours
                  </h2>
                  <dl className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                    <div>
                      <dt className="inline font-semibold text-slate-900 dark:text-slate-100">
                        General OPD:{' '}
                      </dt>
                      <dd className="inline tabular-nums">{HOSPITAL_INFO.opdHours}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-900 dark:text-slate-100">
                        Emergency &amp; Sanjeev Pharma:{' '}
                      </dt>
                      <dd className="inline">{HOSPITAL_INFO.pharmacyHours}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>

            {/* Saved Appointments Preview */}
            {history.length > 0 && (
              <div className="bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  Recent requests saved on this device
                </h3>
                <div className="space-y-2.5">
                  {history.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-[#F6F9F9] dark:bg-[#0B1215] border border-slate-200 dark:border-slate-800 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2 font-semibold text-slate-900 dark:text-slate-100">
                        <span>{item.patientName}</span>
                        <span className="font-mono text-teal-700 dark:text-teal-400">
                          {item.id}
                        </span>
                      </div>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        {item.department} · {item.preferredDate}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Appointment Booking Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                Book an Appointment / Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                Request an OPD slot or send a general question. Our reception team
                will confirm your timing shortly.
              </p>
            </div>

            {confirmed && (
              <div
                role="status"
                className="mb-6 p-4 rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-5 w-5 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-teal-950 dark:text-teal-200">
                        Appointment request saved ({confirmed.id})
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-teal-800 dark:text-teal-300">
                        {confirmed.patientName} · {confirmed.department} ·{' '}
                        {confirmed.preferredDate}. Send directly on WhatsApp for
                        fastest confirmation.
                      </p>
                      <a
                        href={buildWhatsAppBookingUrl(confirmed)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Confirm on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    aria-label="Dismiss appointment confirmation"
                    className="text-teal-700 dark:text-teal-400 hover:opacity-75 p-1"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="apt-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Patient Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apt-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Enter patient's full name"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F6F9F9] dark:bg-[#0B1215] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="apt-phone"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apt-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F6F9F9] dark:bg-[#0B1215] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="apt-dept"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Department
                  </label>
                  <select
                    id="apt-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F6F9F9] dark:bg-[#0B1215] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                    <option value="Sanjeev Pharma Inquiry">
                      Sanjeev Pharma Inquiry
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="apt-date"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Preferred Date <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="apt-date"
                    type="date"
                    required
                    min={getTodayIso()}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F6F9F9] dark:bg-[#0B1215] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="apt-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Message / Symptoms (Optional)
                </label>
                <textarea
                  id="apt-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred doctor, brief reason for visit, or timing preference..."
                  className="w-full p-3.5 rounded-xl bg-[#F6F9F9] dark:bg-[#0B1215] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 resize-y"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-red-600 dark:text-red-400"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm sm:text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Request Appointment</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Large Full-Width Satellite View Map (z=20, t=k) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <SatelliteMapSection
          variant="full"
          heading="Exact Location — Satellite View"
        />
      </section>
    </div>
  );
}

import { useState, useRef, type FormEvent, type ChangeEvent } from 'react';
import {
  PhoneCall,
  Upload,
  CheckCircle2,
  X,
  FileText,
  Clock,
  ShieldCheck,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  ASSETS,
  HOSPITAL_INFO,
  PHARMACY_CATEGORIES,
} from '../data/hospitalData';
import { SafeImage } from '../components/SafeImage';

interface PrescriptionInquiryRecord {
  id: string;
  name: string;
  phone: string;
  notes: string;
  fileName?: string;
  createdAt: string;
}

const STORAGE_KEY = 'sanjeev-pharmacy-inquiries';

function loadInquiries(): PrescriptionInquiryRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PrescriptionInquiryRecord[]) : [];
  } catch {
    return [];
  }
}

export function PharmacyPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [fileName, setFileName] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] =
    useState<PrescriptionInquiryRecord | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<
    PrescriptionInquiryRecord[]
  >(() => loadInquiries());

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Please select a prescription file smaller than 5 MB.');
      return;
    }
    setError(null);
    setFileName(file.name);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPreviewUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  const clearFile = () => {
    setFileName('');
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedNotes = notes.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!trimmedNotes && !fileName) {
      setError('Please list the medicines needed or attach a prescription.');
      return;
    }

    setError(null);

    const record: PrescriptionInquiryRecord = {
      id: `RX-${Date.now().toString().slice(-6)}`,
      name: trimmedName,
      phone: trimmedPhone,
      notes: trimmedNotes || 'Prescription file attached (check with desk).',
      fileName: fileName || undefined,
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    const updated = [record, ...recentInquiries].slice(0, 5);
    setRecentInquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues gracefully
    }

    setSubmittedRecord(record);
    setName('');
    setPhone('');
    setNotes('');
    clearFile();
  };

  const buildWhatsAppLink = (record: PrescriptionInquiryRecord) => {
    const text = `Hello Sanjeev Pharma, my name is ${record.name} (${record.phone}). Medicine Inquiry [${record.id}]: ${record.notes}${
      record.fileName ? ` (Prescription: ${record.fileName})` : ''
    }`;
    return `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="page-enter">
      {/* Pharmacy Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-400 mb-3">
              In-House Medical Store · Open 24/7
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.12]">
              Sanjeev Pharma
            </h1>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Located directly inside the hospital campus in Chirki, Giridih,
              Sanjeev Pharma stocks genuine prescription medicines, emergency
              injectables, surgical consumables, and daily family wellness
              products around the clock.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800">
                <Clock
                  className="h-5 w-5 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    24-Hour Counter
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Day &amp; night dispensing for urgent needs
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800">
                <ShieldCheck
                  className="h-5 w-5 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Verified Stock
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Proper cold-chain storage &amp; batch checks
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>Send Prescription Inquiry</span>
              </a>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-teal-600 dark:hover:border-teal-400 text-slate-900 dark:text-slate-100 text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call Pharmacy Desk</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 min-h-[260px] lg:min-h-full relative">
            <SafeImage
              src={ASSETS.pharmacyInterior}
              alt="Clean organized interior of Sanjeev Pharma inside the hospital"
              fallbackTitle="Sanjeev Pharma Dispensary"
              loading="eager"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* Pharmacy Category Grid (5 Required Categories) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-2xl mb-8 lg:mb-10">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-2">
            Store Inventory
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Medicine &amp; Care Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {PHARMACY_CATEGORIES.map((cat, idx) => (
            <article
              key={cat.id}
              className={`bg-white dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between ${
                idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              }`}
            >
              <div>
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-2 tabular-nums">
                  {cat.code} · Available In-Store
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {cat.description}
                </p>
              </div>
              <ul className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-teal-600 dark:text-teal-400 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Upload Prescription / Medicine Inquiry Feature Block */}
      <section
        id="inquiry"
        className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0E171B] py-14 lg:py-16 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mb-2">
                Quick Medicine Check
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Upload Prescription / Medicine Inquiry
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Checking if a specific medicine or surgical item is in stock before
                visiting? Share your name, phone number, medicine list, or attach a
                photo of your doctor’s prescription.
              </p>

              <div className="mt-6 p-5 rounded-2xl bg-[#F6F9F9] dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 space-y-2 text-sm">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  Direct Pharmacy Assistance
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  For urgent night-time prescriptions, calling the desk directly is
                  the fastest option.
                </p>
                <p className="font-mono text-xs text-teal-800 dark:text-teal-300 pt-1 tabular-nums">
                  {HOSPITAL_INFO.phoneDisplay}
                </p>
              </div>

              {/* Saved Inquiries on This Device */}
              {recentInquiries.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                    Recent inquiries saved on this device
                  </h3>
                  <div className="space-y-2.5">
                    {recentInquiries.slice(0, 3).map((rec) => (
                      <div
                        key={rec.id}
                        className="p-3.5 rounded-xl bg-[#F6F9F9] dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2 font-semibold text-slate-900 dark:text-slate-100">
                          <span>{rec.name}</span>
                          <span className="font-mono text-teal-700 dark:text-teal-400">
                            {rec.id}
                          </span>
                        </div>
                        <p className="mt-1 text-slate-600 dark:text-slate-300 truncate">
                          {rec.notes}
                        </p>
                        <p className="mt-1 text-slate-400 dark:text-slate-500">
                          {rec.createdAt}
                          {rec.fileName ? ` · Attached: ${rec.fileName}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 bg-[#F6F9F9] dark:bg-[#111C21] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
              {submittedRecord && (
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
                          Inquiry saved ({submittedRecord.id})
                        </p>
                        <p className="mt-1 text-teal-800 dark:text-teal-300 text-xs sm:text-sm">
                          Thank you, {submittedRecord.name}. Your medicine inquiry is
                          recorded. You can also send it directly to our counter on
                          WhatsApp for a quicker stock reply.
                        </p>
                        <a
                          href={buildWhatsAppLink(submittedRecord)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      aria-label="Dismiss confirmation"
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
                      htmlFor="rx-name"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="rx-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#0B1215] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rx-phone"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="rx-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#0B1215] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rx-notes"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    Medicine List / Inquiry Note
                  </label>
                  <textarea
                    id="rx-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Type medicine names, strengths, quantities, or any questions for our pharmacist..."
                    className="w-full p-3.5 rounded-xl bg-white dark:bg-[#0B1215] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600 resize-y"
                  />
                </div>

                {/* Prescription File Picker */}
                <div>
                  <span className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5">
                    Attach Prescription Photo or PDF (Optional)
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1215]">
                    <input
                      ref={fileInputRef}
                      id="rx-file"
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                    <label
                      htmlFor="rx-file"
                      className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-teal-600 dark:hover:border-teal-400 text-sm font-medium text-slate-800 dark:text-slate-200 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Upload className="h-4 w-4" aria-hidden="true" />
                      <span>Choose File</span>
                    </label>

                    {fileName ? (
                      <div className="flex items-center justify-between gap-3 flex-1 min-w-0">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {previewUrl ? (
                            <img
                              src={previewUrl}
                              alt="Prescription preview"
                              className="h-10 w-10 rounded-md object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                            />
                          ) : (
                            <FileText
                              className="h-5 w-5 text-teal-700 dark:text-teal-400 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 truncate">
                            {fileName}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={clearFile}
                          aria-label="Remove attached file"
                          className="p-1.5 text-slate-500 hover:text-red-600 dark:hover:text-red-400 shrink-0"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        JPG, PNG, or PDF up to 5 MB. Preview stays on your device.
                      </span>
                    )}
                  </div>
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
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Medicine Inquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

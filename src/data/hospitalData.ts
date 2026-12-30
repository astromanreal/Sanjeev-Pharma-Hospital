/**
 * Centralized editable business data for Sanjeev Pharma & Hospital.
 * Update phone numbers, doctor details, OPD timings, and testimonials here.
 */

export const HOSPITAL_INFO = {
  name: 'Sanjeev Pharma & Hospital',
  shortName: 'Sanjeev Pharma & Hospital',
  pharmacyName: 'Sanjeev Pharma',
  category: 'Multi-Specialty Hospital & 24/7 Pharmacy',
  address: 'Chirki, Giridih, Jharkhand 825108',
  cityState: 'Chirki, Giridih, Jharkhand',
  pinCode: '825108',
  coordinates: {
    lat: 24.0416845,
    lng: 86.1593727,
    label: '24.0416845, 86.1593727',
  },
  // Replace with your live phone number and WhatsApp number (digits only with country code)
  phoneDisplay: '+91 [Insert Hospital Phone Number]',
  phoneHref: 'tel:+910000000000',
  emergencyDisplay: '24/7 Emergency Desk',
  whatsappNumber: '910000000000',
  email: 'info@sanjeevpharmahospital.in',
  opdHours: 'Mon – Sat: 8:00 AM – 8:00 PM (Editable)',
  pharmacyHours: 'Open 24 Hours, 7 Days a Week',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=24.0416845,86.1593727&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=24.0416845,86.1593727',
  viewOnMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=24.0416845,86.1593727',
} as const;

export const ASSETS = {
  heroExterior: '/src/assets/images/hero_hospital_exterior_1798623958133.jpg',
  founderPortrait: '/src/assets/images/founder_lead_doctor_1798623958243.jpg',
  femaleDoctorPortrait:
    '/src/assets/images/doctor_female_specialist_1798623958716.jpg',
  pharmacyInterior: '/src/assets/images/pharmacy_interior_1798623958507.jpg',
  diagnosticsLab: '/src/assets/images/diagnostics_lab_1798623960097.jpg',
  emergencyBay: '/src/assets/images/hospital_emergency_bay_1798623959872.jpg',
} as const;

export type PageRoute = '/' | '/departments' | '/doctors' | '/pharmacy' | '/contact';

export interface DepartmentItem {
  id: string;
  code: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  category: 'Primary Care' | 'Specialized' | 'Urgent & Lab';
  treatments: string[];
  opdTiming: string;
  featured: boolean;
  isUrgent?: boolean;
  image?: string;
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'general-medicine',
    code: '01',
    name: 'General Medicine',
    shortDesc:
      'Primary adult healthcare covering acute fevers, chronic illness management, diabetes, hypertension, and routine health checkups.',
    fullDesc:
      'Comprehensive diagnosis, preventive screening, and long-term care for adults and seniors. Our physicians coordinate seamlessly with the in-house laboratory and pharmacy for timely treatment.',
    category: 'Primary Care',
    treatments: [
      'Diabetes & Thyroid Care',
      'Blood Pressure & Cardiac Screening',
      'Viral, Typhoid & Malaria Treatment',
      'Respiratory & Asthma Management',
    ],
    opdTiming: 'Mon – Sat · 9:00 AM – 2:00 PM, 5:00 PM – 8:00 PM',
    featured: true,
  },
  {
    id: 'pediatrics',
    code: '02',
    name: 'Pediatrics',
    shortDesc:
      'Gentle medical care for newborns, infants, children, and adolescents including routine immunizations and growth tracking.',
    fullDesc:
      'Focused child health services from newborn checkups and vaccination schedules to seasonal infection care and nutritional guidance in a calm, family-friendly consultation environment.',
    category: 'Primary Care',
    treatments: [
      'Newborn & Infant Checkups',
      'Routine Immunization & Vaccines',
      'Childhood Fever & Infection Care',
      'Growth & Nutrition Counseling',
    ],
    opdTiming: 'Mon – Sat · 10:00 AM – 1:30 PM, 4:30 PM – 7:00 PM',
    featured: true,
  },
  {
    id: 'gynecology',
    code: '03',
    name: 'Gynecology & Maternity',
    shortDesc:
      'Dedicated women’s healthcare spanning prenatal checkups, safe delivery support, postnatal care, and hormonal health.',
    fullDesc:
      'Confidential, compassionate care for women at every stage of life. Services include routine antenatal monitoring, menstrual and PCOS evaluation, anemia management, and maternity counseling.',
    category: 'Specialized',
    treatments: [
      'Antenatal & Postnatal Checkups',
      'Menstrual & PCOS Management',
      'Anemia & Women’s Wellness Screening',
      'Family Planning Guidance',
    ],
    opdTiming: 'Mon – Sat · 10:00 AM – 2:00 PM (Editable)',
    featured: true,
  },
  {
    id: 'orthopedics',
    code: '04',
    name: 'Orthopedics & Bone Care',
    shortDesc:
      'Evaluation and treatment for fractures, joint pain, backache, arthritis, sports injuries, and mobility rehabilitation.',
    fullDesc:
      'Timely bone, joint, and muscle care supported by on-site X-Ray imaging, plaster casting, fracture stabilization, and tailored pain-management plans for patients of all ages.',
    category: 'Specialized',
    treatments: [
      'Fracture Care & Plaster Casting',
      'Joint Pain & Arthritis Therapy',
      'Spine & Lower Back Evaluation',
      'Ligament & Minor Trauma Repair',
    ],
    opdTiming: 'Tue, Thu, Sat · 11:00 AM – 3:00 PM (Editable)',
    featured: true,
  },
  {
    id: 'emergency-trauma',
    code: '05',
    name: 'Emergency & Trauma',
    shortDesc:
      'Round-the-clock triage, stabilization, wound care, oxygen support, and rapid referral backed by on-site pharmacy stock.',
    fullDesc:
      'Always-ready emergency desk staffed for urgent injuries, acute illnesses, sudden fever spikes, breathing difficulty, minor burns, and immediate patient stabilization 24 hours a day.',
    category: 'Urgent & Lab',
    treatments: [
      '24/7 Stabilization & First Aid',
      'Wound Suturing & Dressing',
      'Oxygen & Nebulization Support',
      'Ambulance Dispatch Coordination',
    ],
    opdTiming: 'Open 24 Hours · All Days',
    featured: true,
    isUrgent: true,
    image: ASSETS.emergencyBay,
  },
  {
    id: 'diagnostics-lab',
    code: '06',
    name: 'Diagnostics & Lab',
    shortDesc:
      'Accurate in-house pathology blood tests, urine analysis, ECG, digital X-Ray, and ultrasound coordination with fast reporting.',
    fullDesc:
      'Quality-controlled clinical laboratory and diagnostic wing designed for quick turnaround so your treating physician can review test results and start targeted care without unnecessary travel.',
    category: 'Urgent & Lab',
    treatments: [
      'CBC, Sugar, Lipid & Thyroid Panels',
      'Digital X-Ray & ECG Screening',
      'Ultrasound / Imaging Support',
      'Liver & Kidney Function Tests',
    ],
    opdTiming: 'Mon – Sun · 7:30 AM – 8:00 PM (Emergency 24/7)',
    featured: true,
    image: ASSETS.diagnosticsLab,
  },
];

export interface FacilityItem {
  id: string;
  title: string;
  availability: string;
  description: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'ipd-opd',
    title: 'IPD & OPD Care',
    availability: 'Daily Consultations & Inpatient Beds',
    description:
      'Clean, well-ventilated outpatient consultation suites and hygienic inpatient observation rooms with attentive nursing support.',
  },
  {
    id: 'ambulance',
    title: 'Ambulance Service',
    availability: '24/7 On-Call Dispatch',
    description:
      'Equipped patient transport ambulance ready for emergency pickups across Chirki, Giridih, and surrounding towns.',
  },
  {
    id: 'pathology',
    title: 'Pathology Lab',
    availability: 'Same-Day Reporting',
    description:
      'Automated hematology, biochemistry, and routine screening tests performed under strict hygiene and calibration standards.',
  },
  {
    id: 'imaging',
    title: 'Ultrasound & X-Ray',
    availability: 'Diagnostic Imaging Wing',
    description:
      'Clear digital radiography and diagnostic ultrasound support aiding fast orthopedic, abdominal, and maternity assessments.',
  },
  {
    id: 'icu-observation',
    title: 'ICU / Observation Unit',
    availability: 'Monitored Acute Beds',
    description:
      'Continuous vital monitoring, oxygen lines, and emergency resuscitation readiness for patients requiring close supervision.',
  },
  {
    id: 'in-house-pharmacy',
    title: '24/7 Sanjeev Pharma',
    availability: 'Attached Medical Store',
    description:
      'Genuine prescription medicines, surgical essentials, and emergency injectables stocked directly inside the hospital campus.',
  },
];

export interface DoctorItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  specialization: string;
  departmentId: string;
  qualification: string;
  experience: string;
  opdHours: string;
  languages: string;
  photo?: string;
  isFounder?: boolean;
  bio: string;
}

export const DOCTORS: DoctorItem[] = [
  {
    id: 'dr-lead-physician',
    name: 'Dr. [Lead Doctor Name]',
    initials: 'LD',
    role: 'Founder & Senior Consultant',
    specialization: 'General Medicine',
    departmentId: 'general-medicine',
    qualification: 'MBBS, MD (Internal Medicine)',
    experience: 'Editable · 15+ Years Practice',
    opdHours: 'Mon – Sat · 9:00 AM – 2:00 PM',
    languages: 'Hindi, English',
    photo: ASSETS.founderPortrait,
    isFounder: true,
    bio: 'Committed to bringing dependable, honest, and accessible hospital care together with a trusted 24/7 pharmacy to families across Chirki and Giridih.',
  },
  {
    id: 'dr-gynecology',
    name: 'Dr. [Gynecologist Name]',
    initials: 'GY',
    role: 'Consultant Specialist',
    specialization: 'Gynecology & Maternity',
    departmentId: 'gynecology',
    qualification: 'MBBS, MS / DGO (OBG)',
    experience: 'Editable · 10+ Years Practice',
    opdHours: 'Mon – Sat · 10:00 AM – 2:00 PM',
    languages: 'Hindi, English',
    photo: ASSETS.femaleDoctorPortrait,
    bio: 'Providing calm, respectful antenatal, postnatal, and comprehensive women’s healthcare tailored to local families.',
  },
  {
    id: 'dr-pediatrics',
    name: 'Dr. [Pediatrician Name]',
    initials: 'PD',
    role: 'Consultant Pediatrician',
    specialization: 'Pediatrics',
    departmentId: 'pediatrics',
    qualification: 'MBBS, MD / DCH (Pediatrics)',
    experience: 'Editable · 8+ Years Practice',
    opdHours: 'Mon – Sat · 10:00 AM – 1:30 PM',
    languages: 'Hindi, English',
    bio: 'Focused on preventive immunization, newborn wellness, and prompt recovery for infants and growing children.',
  },
  {
    id: 'dr-orthopedics',
    name: 'Dr. [Orthopedic Surgeon Name]',
    initials: 'OR',
    role: 'Visiting Consultant',
    specialization: 'Orthopedics & Bone Care',
    departmentId: 'orthopedics',
    qualification: 'MBBS, MS (Orthopedics)',
    experience: 'Editable · 9+ Years Practice',
    opdHours: 'Tue, Thu, Sat · 11:00 AM – 3:00 PM',
    languages: 'Hindi, English',
    bio: 'Dedicated to joint preservation, fracture stabilization, back pain care, and rehabilitation advice.',
  },
  {
    id: 'dr-emergency',
    name: 'Dr. [Resident Medical Officer]',
    initials: 'EM',
    role: 'Emergency Duty Physician',
    specialization: 'Emergency & Trauma',
    departmentId: 'emergency-trauma',
    qualification: 'MBBS (Emergency Duty)',
    experience: 'Editable · Rotating 24/7 Team',
    opdHours: '24/7 Emergency Desk',
    languages: 'Hindi, English',
    bio: 'Managing round-the-clock acute triage, wound care, stabilization, and inpatient monitoring duties.',
  },
  {
    id: 'dr-diagnostics',
    name: 'Dr. [Pathologist / Radiologist]',
    initials: 'DL',
    role: 'Diagnostics Lead',
    specialization: 'Diagnostics & Lab',
    departmentId: 'diagnostics-lab',
    qualification: 'MBBS, MD (Pathology)',
    experience: 'Editable · Quality Control Lead',
    opdHours: 'Mon – Sun · 8:00 AM – 6:00 PM',
    languages: 'Hindi, English',
    bio: 'Overseeing laboratory accuracy, blood panel reporting, and diagnostic imaging verification for timely clinical decisions.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  patientName: string;
  locality: string;
  department: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    quote:
      'Placeholder review: Having both the doctor consultation and Sanjeev Pharma open at night saved us an urgent trip to the city. Staff were calm and explained every medicine clearly.',
    patientName: '[Patient Name]',
    locality: 'Chirki, Giridih',
    department: 'Emergency & Pharmacy',
  },
  {
    id: 'rev-2',
    quote:
      'Placeholder review: The clinic rooms are very clean and well-organized. Our child’s checkup and vaccination were handled gently without a long waiting time.',
    patientName: '[Parent Name]',
    locality: 'Giridih District',
    department: 'Pediatrics',
  },
  {
    id: 'rev-3',
    quote:
      'Placeholder review: Blood tests were completed right inside the hospital and the report reached the doctor the same afternoon. Very reassuring experience for our elderly father.',
    patientName: '[Family Member Name]',
    locality: 'Nearby Locality',
    department: 'General Medicine & Lab',
  },
  {
    id: 'rev-4',
    quote:
      'Placeholder review: Genuine medicines at fair prices and polite pharmacists who carefully double-check the prescription before handing over tablets.',
    patientName: '[Customer Name]',
    locality: 'Chirki Bazaar',
    department: 'Sanjeev Pharma',
  },
];

export interface PharmacyCategory {
  id: string;
  code: string;
  title: string;
  description: string;
  items: string[];
}

export const PHARMACY_CATEGORIES: PharmacyCategory[] = [
  {
    id: 'prescription',
    code: '01',
    title: 'Prescription Medicines',
    description:
      'Verified branded and standard generic medicines dispensed strictly against registered doctor prescriptions.',
    items: [
      'Cardiac & Diabetes Refills',
      'Antibiotics & Infection Course',
      'Pediatric Syrups & Drops',
      'Maternity & Iron Supplements',
    ],
  },
  {
    id: 'otc-first-aid',
    code: '02',
    title: 'OTC & First Aid',
    description:
      'Everyday relief essentials and home emergency supplies available around the clock without delay.',
    items: [
      'Fever, Cold & Pain Relief',
      'Antiseptics & Wound Dressings',
      'ORS & Hydration Packs',
      'Thermometers & Bandages',
    ],
  },
  {
    id: 'baby-mother',
    code: '03',
    title: 'Baby & Mother Care',
    description:
      'Safe, dermatologist-trusted infant hygiene, nutrition, and postpartum recovery essentials.',
    items: [
      'Infant Formula & Feeding Gear',
      'Diapers, Wipes & Rash Care',
      'Prenatal & Lactation Nutrition',
      'Gentle Baby Bath Essentials',
    ],
  },
  {
    id: 'wellness',
    code: '04',
    title: 'Wellness & Supplements',
    description:
      'Preventive healthcare supplements and monitoring devices supporting long-term family wellbeing.',
    items: [
      'Multivitamins & Calcium D3',
      'Protein & Recovery Powders',
      'BP Monitors & Glucometers',
      'Immunity & Digestive Support',
    ],
  },
  {
    id: 'surgical',
    code: '05',
    title: 'Surgical Supplies',
    description:
      'Hospital-grade consumables, orthopedic supports, and sterile home-nursing supplies.',
    items: [
      'IV Fluids, Syringes & Gloves',
      'Sterile Gauze & Catheters',
      'Knee, Wrist & Lumbar Belts',
      'Nebulizer Masks & Kits',
    ],
  },
];

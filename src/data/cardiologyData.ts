export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  note: string;
}

export interface DoctorProfile {
  name: string;
  shortName: string;
  title: string;
  hospital: string;
  region: string;
  experienceYears: string;
  proceduresCount: string;
  patientRating: string;
  bio: string;
  education: EducationItem[];
  certifications: string[];
  specializations: string[];
}

export type DiseaseCategory =
  | 'Vascular'
  | 'Rhythm'
  | 'Muscle'
  | 'Preventive'
  | 'Structural';

export interface HeartDisease {
  id: string;
  category: DiseaseCategory;
  name: string;
  urgency: string;
  summary: string;
  symptoms: string[];
  treatment: string;
}

export type InstructionTabKey =
  | 'beforeVisit'
  | 'preProcedure'
  | 'postRecovery'
  | 'emergency';

export interface InstructionSection {
  title: string;
  subtitle: string;
  items: string[];
}

export interface HospitalService {
  name: string;
  description: string;
  tag: string;
}

export interface MedicalStaffMember {
  name: string;
  role: string;
  credentials: string;
  focus: string;
}

export interface DoctorAchievement {
  metric: string;
  title: string;
  description: string;
}

export interface HealthyHeartPillar {
  badge: string;
  title: string;
  summary: string;
  actionTip: string;
}

export const doctorProfile: DoctorProfile = {
  name: 'Dr. John Dave, MD, FACC, FSCAI',
  shortName: 'Dr. John Dave',
  title: 'Chief of Interventional Cardiology & Structural Heart Program',
  hospital: 'Beacon Heart & Vascular Institute',
  region: 'Boston, Massachusetts, USA',
  experienceYears: '18+ Years',
  proceduresCount: '4,500+',
  patientRating: '4.9 / 5.0',
  bio: 'Dr. John Dave is a nationally recognized, board-certified interventional cardiologist dedicated to preventing, diagnosing, and treating complex cardiovascular diseases. Combining evidence-based American Heart Association protocols with minimally invasive catheterization techniques, he helps patients across New England and the United States return to active, heart-healthy lives.',
  education: [
    {
      degree: 'MD (Doctor of Medicine)',
      institution: 'Harvard Medical School, Boston, MA',
      year: '2004 — 2008',
      note: 'Graduated Magna Cum Laude, Alpha Omega Alpha Honor Society',
    },
    {
      degree: 'Residency in Internal Medicine',
      institution: 'Massachusetts General Hospital, Boston, MA',
      year: '2008 — 2011',
      note: 'Chief Resident in Cardiovascular Acute Care',
    },
    {
      degree: 'Fellowship in Cardiovascular Disease',
      institution: 'Johns Hopkins Hospital, Baltimore, MD',
      year: '2011 — 2014',
      note: 'Clinical Research in Coronary Artery Remodeling',
    },
    {
      degree: 'Subspecialty Fellowship in Interventional Cardiology',
      institution: 'Cleveland Clinic Heart & Vascular Institute, OH',
      year: '2014 — 2015',
      note: 'Advanced Structural Heart & TAVR Training',
    },
  ],
  certifications: [
    'American Board of Internal Medicine — Cardiovascular Disease',
    'American Board of Internal Medicine — Interventional Cardiology',
    'Fellow of the American College of Cardiology (FACC)',
    'Fellow of the Society for Cardiovascular Angiography & Interventions (FSCAI)',
    'National Board of Echocardiography (NBE) Certified',
  ],
  specializations: [
    'Coronary Artery Disease & Complex Angioplasty',
    'Transcatheter Aortic Valve Replacement (TAVR)',
    'Heart Failure & Cardiomyopathy Management',
    'Preventive Cardiology & Lipid Disorders',
    'Atrial Fibrillation & Arrhythmia Care',
    'Resistant Hypertension Management',
  ],
};

export const heartDiseases: HeartDisease[] = [
  {
    id: 'cad',
    category: 'Vascular',
    name: 'Coronary Artery Disease (CAD)',
    urgency: 'High Priority',
    summary:
      'Narrowing of the coronary arteries caused by cholesterol plaque buildup (atherosclerosis), reducing oxygen-rich blood flow to the heart muscle.',
    symptoms: [
      'Chest pressure, tightness, or squeezing (angina)',
      'Shortness of breath during light exertion',
      'Pain radiating to the left arm, jaw, neck, or back',
      'Unexplained fatigue or cold sweats',
    ],
    treatment:
      'Lifestyle optimization, statin & antiplatelet therapy, coronary stenting (PCI), or bypass coordination.',
  },
  {
    id: 'afib',
    category: 'Rhythm',
    name: 'Atrial Fibrillation & Arrhythmias',
    urgency: 'Monitor Closely',
    summary:
      'Irregular or rapid electrical signaling in the upper chambers of the heart, which can increase stroke risk and reduce pumping efficiency.',
    symptoms: [
      'Fluttering, racing, or pounding heartbeat (palpitations)',
      'Dizziness, lightheadedness, or near-fainting',
      'Reduced exercise tolerance',
      'Intermittent shortness of breath',
    ],
    treatment:
      'Rate & rhythm control medications, stroke-preventive anticoagulation, and catheter ablation.',
  },
  {
    id: 'hf',
    category: 'Muscle',
    name: 'Congestive Heart Failure',
    urgency: 'Specialized Care',
    summary:
      'A chronic condition where the heart muscle either becomes too weak or too stiff to pump enough blood to meet the body’s daily needs.',
    symptoms: [
      'Swelling in ankles, feet, legs, or abdomen',
      'Shortness of breath when lying flat (orthopnea)',
      'Sudden weight gain from fluid retention',
      'Persistent cough with white or pink-tinged mucus',
    ],
    treatment:
      'Guideline-directed medical therapy (GDMT), sodium/fluid management, and cardiac resynchronization devices.',
  },
  {
    id: 'htn',
    category: 'Preventive',
    name: 'Hypertension (High Blood Pressure)',
    urgency: 'Silent Risk',
    summary:
      'Elevated force of blood pushing against artery walls over time. Often symptomless, it strains the heart and damages blood vessels.',
    symptoms: [
      'Usually asymptomatic ("the silent killer")',
      'Morning headaches or blurred vision in severe spikes',
      'Chest tightness during hypertensive urgency',
    ],
    treatment:
      'DASH nutrition plan, home BP telemonitoring, stress reduction, and targeted antihypertensive therapy.',
  },
  {
    id: 'valve',
    category: 'Structural',
    name: 'Valvular Heart Disease',
    urgency: 'Structural',
    summary:
      'Damage or stiffness (stenosis or regurgitation) in one of the four heart valves, disrupting one-way blood flow through the heart.',
    symptoms: [
      'Audible heart murmur detected during exam',
      'Fatigue and declining stamina',
      'Fainting spells (syncope) during activity',
      'Swelling in the lower extremities',
    ],
    treatment:
      '3D echocardiographic surveillance and minimally invasive TAVR or MitraClip valve repair.',
  },
  {
    id: 'pad',
    category: 'Vascular',
    name: 'Peripheral Artery Disease (PAD)',
    urgency: 'Vascular',
    summary:
      'Plaque accumulation in arteries supplying the legs and arms, strongly correlated with coronary artery disease.',
    symptoms: [
      'Leg cramping or pain when walking (claudication)',
      'Coldness or numbness in the lower leg or foot',
      'Slow-healing sores on toes or feet',
    ],
    treatment:
      'Supervised walking therapy, vascular ultrasound, cholesterol lowering, and endovascular angioplasty.',
  },
];

export const patientInstructions: Record<InstructionTabKey, InstructionSection> = {
  beforeVisit: {
    title: 'Before Your Cardiology Consultation',
    subtitle: 'Help Dr. Dave evaluate your cardiovascular profile efficiently on day one.',
    items: [
      'Bring a complete, updated list of all prescription medications, over-the-counter drugs, and supplements (with dosages).',
      'Bring recent lab results (lipid panel, HbA1c, metabolic panel) and any prior ECGs or echocardiogram reports from the past 12 months.',
      'Keep a 7-day home blood pressure & resting heart rate log (morning and evening readings).',
      'Wear a comfortable two-piece outfit so an ECG or chest auscultation can be performed easily.',
      'Write down your top 3 questions or symptom triggers (e.g., stairs, cold weather, stress).',
    ],
  },
  preProcedure: {
    title: 'Pre-Procedure Care (Angiogram / Stress Test)',
    subtitle: 'Standard USA cardiac lab safety instructions prior to diagnostic or interventional procedures.',
    items: [
      'Fasting: Do not eat solid foods after midnight before a morning catheterization or transesophageal echo. Clear water is permitted up to 2 hours prior.',
      'Caffeine Ban (24 Hours): Avoid coffee, tea, soda, chocolate, and energy drinks for 24 hours before a nuclear or pharmacologic stress test.',
      'Medications: Take morning blood pressure pills with a small sip of water unless instructed otherwise. Hold blood thinners (Warfarin, Eliquis, Xarelto) or Metformin ONLY as directed by Dr. Dave’s nurse.',
      'Arrange a Ride: Because mild sedation is used in the cath lab, a responsible adult must drive you home.',
    ],
  },
  postRecovery: {
    title: 'Post-Procedure & Daily Heart Recovery',
    subtitle: 'Protecting your arterial access site and supporting long-term cardiac healing.',
    items: [
      'Access Site Care: Keep the wrist (radial) or groin (femoral) dressing clean and dry for 48 hours. No baths, hot tubs, or swimming for 7 days.',
      'Activity Limits: Avoid lifting anything heavier than 10 lbs (4.5 kg) for the first 5–7 days. Begin gentle 10-minute flat walks on day 2.',
      'Never Skip Dual Antiplatelet Therapy: If a stent was placed, taking Aspirin + Clopidogrel/Ticagrelor exactly as prescribed is critical to prevent stent clotting.',
      'Cardiac Rehabilitation: Enroll in our 12-week supervised outpatient rehab program to rebuild stamina safely.',
    ],
  },
  emergency: {
    title: 'Emergency Warning Signs — Call 911 Immediately',
    subtitle: 'Never drive yourself to the hospital if you experience acute cardiac symptoms.',
    items: [
      'Crushing, squeezing, or burning chest pain lasting more than 5 minutes or returning at rest.',
      'Pain spreading to the jaw, neck, shoulders, back, or either arm.',
      'Sudden severe shortness of breath, cold sweat, nausea, or sense of impending doom.',
      'Sudden fainting (syncope), slurred speech, or one-sided weakness (stroke signs).',
      'Rapid heart rate over 140 BPM at rest accompanied by dizziness or chest discomfort.',
    ],
  },
};

export const hospitalServices: HospitalService[] = [
  {
    name: '24/7 Cardiac Catheterization & PCI Lab',
    description:
      'State-of-the-art biplane angiography suites for emergency heart attack intervention (door-to-balloon under 45 minutes) and elective radial stenting.',
    tag: 'Interventional',
  },
  {
    name: 'Non-Invasive Echocardiography & Stress Lab',
    description:
      '3D transthoracic & transesophageal echo, treadmill stress testing, and nuclear myocardial perfusion imaging with same-week reporting.',
    tag: 'Diagnostics',
  },
  {
    name: 'Electrophysiology & Device Clinic',
    description:
      'Comprehensive pacemaker, ICD, and loop recorder implantation plus remote wireless telemetry monitoring from home.',
    tag: 'Heart Rhythm',
  },
  {
    name: 'Structural Heart & Valve Center',
    description:
      'Multidisciplinary heart-team evaluation for minimally invasive TAVR valve replacement without open-heart surgery.',
    tag: 'Structural',
  },
  {
    name: 'Preventive Cardiology & Lipid Clinic',
    description:
      'Coronary calcium scoring (CAC), advanced Lp(a) & ApoB biomarker testing, and personalized nutrition & exercise prescriptions.',
    tag: 'Prevention',
  },
  {
    name: 'Outpatient Cardiac Rehabilitation',
    description:
      'ECG-monitored exercise training, nutrition counseling, and stress resilience coaching for post-stent and heart failure patients.',
    tag: 'Recovery',
  },
];

export const medicalStaff: MedicalStaffMember[] = [
  {
    name: 'Dr. Elena Rostova, MD',
    role: 'Director of Non-Invasive Echocardiography',
    credentials: 'MD, FASE — Boston University School of Medicine',
    focus: '3D Valve Imaging & Women’s Heart Health',
  },
  {
    name: 'Dr. Marcus Vance, MD, FHRS',
    role: 'Lead Cardiac Electrophysiologist',
    credentials: 'MD, FHRS — Yale School of Medicine',
    focus: 'Atrial Fibrillation Ablation & Pacemakers',
  },
  {
    name: 'Sarah Jenkins, MSN, ACNP-BC',
    role: 'Lead Cardiology Nurse Practitioner',
    credentials: 'Board-Certified Acute Care NP',
    focus: 'Heart Failure Clinic & Post-Op Follow-Up',
  },
  {
    name: 'David Chen, RD, CEP',
    role: 'Clinical Cardiac Exercise Physiologist',
    credentials: 'ACSM Certified Clinical Exercise Physiologist',
    focus: 'Cardiac Rehab & Metabolic Conditioning',
  },
];

export const doctorAchievements: DoctorAchievement[] = [
  {
    metric: '99.4%',
    title: 'Radial PCI Success Rate',
    description: 'Minimally invasive wrist-access angioplasty with faster recovery and fewer bleeding risks.',
  },
  {
    metric: '< 38 min',
    title: 'Door-to-Balloon Time',
    description: 'Recognized by the American Heart Association Mission: Lifeline Gold Plus quality award.',
  },
  {
    metric: '42+ Papers',
    title: 'Peer-Reviewed Research',
    description: 'Published in JACC and Circulation on coronary remodeling, lipid lowering, and TAVR outcomes.',
  },
  {
    metric: '2020–2026',
    title: 'Castle Connolly Top Doctor',
    description: 'Voted among the top 5% of US interventional cardiologists in New England for 7 consecutive years.',
  },
];

export const healthyHeartPillars: HealthyHeartPillar[] = [
  {
    badge: 'Nutrition',
    title: 'Heart-Smart Mediterranean Plate',
    summary: 'Fill half your plate with leafy greens and colorful vegetables, choose wild salmon or legumes, and cook with extra-virgin olive oil.',
    actionTip: 'Swap refined carbs for oats, quinoa, and berries to support healthy triglycerides.',
  },
  {
    badge: 'Movement',
    title: 'Zone 2 Aerobic Conditioning',
    summary: 'Sustained brisk walking, cycling, or swimming at 60–75% of max heart rate strengthens the heart muscle and lowers resting BPM.',
    actionTip: 'Aim for 30 minutes a day, 5 days a week, plus 2 light strength sessions.',
  },
  {
    badge: 'Sleep & Stress',
    title: 'Cortisol & Blood Pressure Reset',
    summary: '7–8 hours of restorative sleep prevents nighttime blood pressure spikes and reduces arterial inflammation.',
    actionTip: 'Practice 5 minutes of slow nasal breathing (4s inhale, 6s exhale) before bed.',
  },
  {
    badge: 'Screening',
    title: 'Know Your Core Numbers Early',
    summary: 'Track blood pressure, fasting ApoB/LDL cholesterol, HbA1c, and coronary calcium score (CAC) before symptoms appear.',
    actionTip: 'Schedule an annual preventive cardiac checkup starting at age 35–40.',
  },
];

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  disease: string;
  status: "Critical" | "Stable" | "Recovering" | "Discharged";
  admitted: string;
  room: string;
  doctor: string;
  treatment: string;
  symptoms: string[];
  vitals: {
    heartRate: number;
    bloodPressure: string;
    temperature: number;
    oxygenLevel: number;
  };
}

export const mockPatients: Patient[] = [
  {
    id: "P001",
    name: "Arjun Mehta",
    age: 45,
    gender: "Male",
    disease: "Pneumonia",
    status: "Stable",
    admitted: "2026-02-28",
    room: "ICU-04",
    doctor: "Dr. Priya Sharma",
    treatment: "Antibiotics IV + Oxygen Therapy",
    symptoms: ["Cough", "Fever", "Shortness of Breath", "Chest Pain"],
    vitals: { heartRate: 88, bloodPressure: "130/85", temperature: 38.2, oxygenLevel: 94 },
  },
  {
    id: "P002",
    name: "Sarah Johnson",
    age: 32,
    gender: "Female",
    disease: "Type 2 Diabetes",
    status: "Recovering",
    admitted: "2026-03-01",
    room: "W2-12",
    doctor: "Dr. Raj Patel",
    treatment: "Insulin Therapy + Diet Control",
    symptoms: ["Frequent Urination", "Fatigue", "Blurred Vision"],
    vitals: { heartRate: 76, bloodPressure: "120/80", temperature: 36.8, oxygenLevel: 98 },
  },
  {
    id: "P003",
    name: "Chen Wei",
    age: 67,
    gender: "Male",
    disease: "Cardiac Arrhythmia",
    status: "Critical",
    admitted: "2026-03-03",
    room: "ICU-01",
    doctor: "Dr. Ananya Iyer",
    treatment: "Amiodarone + Cardioversion",
    symptoms: ["Palpitations", "Dizziness", "Chest Discomfort", "Fatigue"],
    vitals: { heartRate: 120, bloodPressure: "145/95", temperature: 37.1, oxygenLevel: 91 },
  },
  {
    id: "P004",
    name: "Emily Rodriguez",
    age: 28,
    gender: "Female",
    disease: "Acute Appendicitis",
    status: "Recovering",
    admitted: "2026-03-02",
    room: "S1-06",
    doctor: "Dr. Vikram Singh",
    treatment: "Post-Appendectomy Care",
    symptoms: ["Abdominal Pain", "Nausea", "Fever", "Loss of Appetite"],
    vitals: { heartRate: 82, bloodPressure: "118/76", temperature: 37.4, oxygenLevel: 97 },
  },
  {
    id: "P005",
    name: "James Wilson",
    age: 55,
    gender: "Male",
    disease: "Chronic Kidney Disease",
    status: "Stable",
    admitted: "2026-02-25",
    room: "W3-08",
    doctor: "Dr. Meena Gupta",
    treatment: "Dialysis + ACE Inhibitors",
    symptoms: ["Swelling", "Fatigue", "Decreased Urine Output", "Nausea"],
    vitals: { heartRate: 72, bloodPressure: "155/100", temperature: 36.9, oxygenLevel: 95 },
  },
  {
    id: "P006",
    name: "Aisha Khan",
    age: 41,
    gender: "Female",
    disease: "Migraine",
    status: "Discharged",
    admitted: "2026-03-01",
    room: "W1-03",
    doctor: "Dr. Priya Sharma",
    treatment: "Triptans + Preventive Medication",
    symptoms: ["Severe Headache", "Sensitivity to Light", "Nausea", "Aura"],
    vitals: { heartRate: 68, bloodPressure: "115/72", temperature: 36.6, oxygenLevel: 99 },
  },
  {
    id: "P007",
    name: "Robert Chang",
    age: 73,
    gender: "Male",
    disease: "COPD Exacerbation",
    status: "Critical",
    admitted: "2026-03-04",
    room: "ICU-02",
    doctor: "Dr. Ananya Iyer",
    treatment: "Bronchodilators + Corticosteroids + O2",
    symptoms: ["Severe Dyspnea", "Wheezing", "Cyanosis", "Productive Cough"],
    vitals: { heartRate: 105, bloodPressure: "140/90", temperature: 37.8, oxygenLevel: 88 },
  },
  {
    id: "P008",
    name: "Lisa Fernandez",
    age: 36,
    gender: "Female",
    disease: "Dengue Fever",
    status: "Stable",
    admitted: "2026-03-03",
    room: "W2-05",
    doctor: "Dr. Raj Patel",
    treatment: "Hydration + Platelet Monitoring",
    symptoms: ["High Fever", "Joint Pain", "Rash", "Headache"],
    vitals: { heartRate: 95, bloodPressure: "110/70", temperature: 39.1, oxygenLevel: 96 },
  },
];

import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, Thermometer, Droplets, Activity, Pill, Calendar, MapPin, User } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { mockPatients } from "@/data/patients";

const PatientDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const patient = mockPatients.find(p => p.id === id);

  if (!patient) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="font-display text-2xl text-foreground">Patient not found</p>
          <motion.button whileHover={{ scale: 1.05 }} onClick={() => navigate("/patients")} className="mt-4 text-primary font-mono text-sm">
            ← Back to patients
          </motion.button>
        </div>
      </AppLayout>
    );
  }

  const statusColor: Record<string, string> = {
    Critical: "text-neon-red neon-glow-cyan border-neon-red/40 bg-neon-red/10",
    Stable: "text-primary border-primary/40 bg-primary/10",
    Recovering: "text-accent border-accent/40 bg-accent/10",
    Discharged: "text-muted-foreground border-muted-foreground/40 bg-muted/50",
  };

  const vitalCards = [
    { icon: Heart, label: "Heart Rate", value: `${patient.vitals.heartRate} bpm`, color: "text-neon-red", glow: "neon-glow-cyan" },
    { icon: Activity, label: "Blood Pressure", value: patient.vitals.bloodPressure, color: "text-secondary", glow: "neon-glow-purple" },
    { icon: Thermometer, label: "Temperature", value: `${patient.vitals.temperature}°C`, color: "text-neon-orange", glow: "" },
    { icon: Droplets, label: "Oxygen Level", value: `${patient.vitals.oxygenLevel}%`, color: "text-primary", glow: "neon-glow-green" },
  ];

  return (
    <AppLayout>
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ x: -4 }}
        onClick={() => navigate("/patients")}
        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 font-mono text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        BACK TO PATIENTS
      </motion.button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-xl p-6 mb-6 relative overflow-hidden"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-5">
            <motion.div
              animate={{ boxShadow: ["0 0 10px hsl(185 100% 50% / 0.2)", "0 0 20px hsl(185 100% 50% / 0.4)", "0 0 10px hsl(185 100% 50% / 0.2)"] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-20 h-20 rounded-full bg-muted flex items-center justify-center font-display text-2xl font-bold text-primary"
            >
              {patient.name.split(" ").map(n => n[0]).join("")}
            </motion.div>
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">{patient.name}</h1>
              <p className="text-muted-foreground font-mono text-sm mt-1">
                ID: {patient.id} • {patient.age} years • {patient.gender}
              </p>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Room {patient.room}</span>
                <span className="flex items-center gap-1"><User className="w-3 h-3" /> {patient.doctor}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Admitted {patient.admitted}</span>
              </div>
            </div>
          </div>
          <motion.span
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`px-4 py-2 rounded-lg text-sm font-display font-bold border ${statusColor[patient.status]}`}
          >
            {patient.status.toUpperCase()}
          </motion.span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vitals */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-6"
        >
          <h2 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" /> VITALS MONITOR
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {vitalCards.map((vital, i) => (
              <motion.div
                key={vital.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`bg-muted/30 rounded-lg p-4 border border-border hover:border-primary/30 transition-all ${vital.glow}`}
              >
                <vital.icon className={`w-6 h-6 ${vital.color} mb-2`} />
                <p className="text-xs text-muted-foreground font-mono">{vital.label}</p>
                <p className="text-xl font-display font-bold text-foreground mt-1">{vital.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Disease & Treatment */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="glass rounded-xl p-6">
            <h2 className="font-display font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
              <Pill className="w-5 h-5 text-secondary" /> DIAGNOSIS & TREATMENT
            </h2>
            <div className="space-y-3">
              <div className="bg-muted/30 rounded-lg p-4 border border-border">
                <p className="text-xs text-muted-foreground font-mono mb-1">DISEASE</p>
                <p className="text-lg font-semibold text-foreground">{patient.disease}</p>
              </div>
              <div className="bg-muted/30 rounded-lg p-4 border border-border">
                <p className="text-xs text-muted-foreground font-mono mb-1">TREATMENT PLAN</p>
                <p className="text-sm text-foreground">{patient.treatment}</p>
              </div>
            </div>
          </div>

          <div className="glass rounded-xl p-6">
            <h2 className="font-display font-semibold text-lg text-foreground mb-3">SYMPTOMS</h2>
            <div className="flex flex-wrap gap-2">
              {patient.symptoms.map((symptom, i) => (
                <motion.span
                  key={symptom}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-3 py-1.5 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20 hover:border-primary/50 transition-all cursor-default"
                >
                  {symptom}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default PatientDetail;

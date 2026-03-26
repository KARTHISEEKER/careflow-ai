import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Search, Filter, UserPlus, ChevronRight, Heart, Thermometer, Droplets } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { mockPatients, Patient } from "@/data/patients";

const statusConfig: Record<string, { color: string; bg: string; dot: string }> = {
  Critical: { color: "text-neon-red", bg: "bg-neon-red/10 border-neon-red/30", dot: "bg-neon-red animate-pulse" },
  Stable: { color: "text-primary", bg: "bg-primary/10 border-primary/30", dot: "bg-primary" },
  Recovering: { color: "text-accent", bg: "bg-accent/10 border-accent/30", dot: "bg-accent" },
  Discharged: { color: "text-muted-foreground", bg: "bg-muted/50 border-muted-foreground/30", dot: "bg-muted-foreground" },
};

const PatientsPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showAddForm, setShowAddForm] = useState(false);

  const filtered = mockPatients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.disease.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold neon-text-cyan text-primary mb-2">PATIENT RECORDS</h1>
            <p className="text-muted-foreground font-mono text-sm">{mockPatients.length} patients registered</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-display font-semibold text-sm neon-glow-cyan"
          >
            <UserPlus className="w-4 h-4" />
            ADD PATIENT
          </motion.button>
        </div>
      </motion.div>

      {/* Add Patient Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass rounded-xl p-6 mb-6 neon-glow-purple overflow-hidden"
          >
            <h3 className="font-display font-semibold text-secondary mb-4">NEW PATIENT ENTRY</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {["Patient Name", "Age", "Disease", "Room Number", "Assigned Doctor", "Treatment"].map((label) => (
                <div key={label}>
                  <label className="text-xs text-muted-foreground font-mono mb-1 block">{label}</label>
                  <input className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground text-sm focus:outline-none focus:border-primary transition-all" placeholder={label} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-4">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="px-6 py-2 bg-accent text-accent-foreground rounded-lg font-display font-semibold text-sm">
                SAVE PATIENT
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setShowAddForm(false)} className="px-6 py-2 bg-muted text-foreground rounded-lg font-display font-semibold text-sm">
                CANCEL
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col md:flex-row gap-4 mb-6"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patients by name, ID, or disease..."
            className="w-full pl-10 pr-4 py-3 bg-input border border-border rounded-lg text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          {["All", "Critical", "Stable", "Recovering", "Discharged"].map((s) => (
            <motion.button
              key={s}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all border ${
                statusFilter === s
                  ? "bg-primary/15 text-primary border-primary/40"
                  : "bg-muted/30 text-muted-foreground border-transparent hover:border-border"
              }`}
            >
              {s.toUpperCase()}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Patient Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((patient, i) => {
          const cfg = statusConfig[patient.status];
          return (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ scale: 1.02, y: -4 }}
              onClick={() => navigate(`/patients/${patient.id}`)}
              className="glass rounded-xl p-5 cursor-pointer group relative overflow-hidden border border-transparent hover:border-primary/20 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 rounded-full bg-muted flex items-center justify-center font-display text-sm font-bold text-primary"
                  >
                    {patient.name.split(" ").map(n => n[0]).join("")}
                  </motion.div>
                  <div>
                    <p className="font-semibold text-foreground">{patient.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">ID: {patient.id} • {patient.age}y • {patient.gender}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-md text-xs font-mono font-semibold border ${cfg.bg} ${cfg.color} flex items-center gap-1`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                  {patient.status}
                </span>
              </div>

              <div className="mb-3">
                <p className="text-sm text-foreground font-semibold">{patient.disease}</p>
                <p className="text-xs text-muted-foreground">Room {patient.room} • {patient.doctor}</p>
              </div>

              {/* Vitals mini bar */}
              <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-neon-red" />{patient.vitals.heartRate} bpm</span>
                <span className="flex items-center gap-1"><Thermometer className="w-3 h-3 text-neon-orange" />{patient.vitals.temperature}°C</span>
                <span className="flex items-center gap-1"><Droplets className="w-3 h-3 text-primary" />O₂ {patient.vitals.oxygenLevel}%</span>
              </div>

              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="w-5 h-5 text-primary" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 text-muted-foreground">
          <p className="font-display text-lg">No patients found</p>
          <p className="text-sm font-mono mt-2">Try adjusting your search or filters</p>
        </motion.div>
      )}
    </AppLayout>
  );
};

export default PatientsPage;

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Users, AlertTriangle, HeartPulse, Activity,
  TrendingUp, Bed, Stethoscope, Brain
} from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { mockPatients } from "@/data/patients";

const StatCard = ({ icon: Icon, label, value, color, delay }: {
  icon: any; label: string; value: string | number; color: string; delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ scale: 1.05, y: -5 }}
    className={`glass rounded-xl p-6 relative overflow-hidden group cursor-pointer`}
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
    <div className="relative z-10">
      <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <p className="text-muted-foreground text-sm font-medium mb-1">{label}</p>
      <p className="text-3xl font-display font-bold text-foreground">{value}</p>
    </div>
    <motion.div
      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ delay: delay + 0.3, duration: 0.8 }}
      style={{ transformOrigin: "left" }}
    />
  </motion.div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const totalPatients = mockPatients.length;
  const critical = mockPatients.filter(p => p.status === "Critical").length;
  const stable = mockPatients.filter(p => p.status === "Stable").length;
  const recovering = mockPatients.filter(p => p.status === "Recovering").length;
  const discharged = mockPatients.filter(p => p.status === "Discharged").length;

  const recentPatients = mockPatients.slice(0, 5);

  const statusColor = (s: string) => {
    switch (s) {
      case "Critical": return "text-neon-red";
      case "Stable": return "text-primary";
      case "Recovering": return "text-accent";
      case "Discharged": return "text-muted-foreground";
      default: return "";
    }
  };

  const statusDot = (s: string) => {
    switch (s) {
      case "Critical": return "bg-neon-red animate-pulse";
      case "Stable": return "bg-primary";
      case "Recovering": return "bg-accent";
      case "Discharged": return "bg-muted-foreground";
      default: return "";
    }
  };

  return (
    <AppLayout>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-display font-bold neon-text-cyan text-primary mb-2">
          SYSTEM DASHBOARD
        </h1>
        <p className="text-muted-foreground font-mono text-sm">
          Real-time hospital monitoring • {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon={Users} label="Total Patients" value={totalPatients} color="from-primary/5 to-transparent" delay={0.1} />
        <StatCard icon={AlertTriangle} label="Critical" value={critical} color="from-neon-red/5 to-transparent" delay={0.2} />
        <StatCard icon={HeartPulse} label="Stable" value={stable} color="from-primary/5 to-transparent" delay={0.3} />
        <StatCard icon={Activity} label="Recovering" value={recovering} color="from-accent/5 to-transparent" delay={0.4} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Patients */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 glass rounded-xl p-6 relative overflow-hidden scan-line"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-lg text-foreground">Recent Patients</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/patients")}
              className="text-xs font-mono text-primary hover:text-primary/80 transition-colors px-3 py-1 rounded-md border border-primary/30 hover:bg-primary/10"
            >
              VIEW ALL →
            </motion.button>
          </div>

          <div className="space-y-3">
            {recentPatients.map((patient, i) => (
              <motion.div
                key={patient.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ x: 8, backgroundColor: "hsl(220 30% 12% / 0.5)" }}
                onClick={() => navigate(`/patients/${patient.id}`)}
                className="flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all border border-transparent hover:border-primary/20"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-display text-sm font-bold text-primary">
                    {patient.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{patient.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{patient.disease} • Room {patient.room}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${statusDot(patient.status)}`} />
                  <span className={`text-xs font-mono font-semibold ${statusColor(patient.status)}`}>
                    {patient.status.toUpperCase()}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-xl p-6 space-y-4"
        >
          <h2 className="font-display font-semibold text-lg text-foreground mb-4">Quick Actions</h2>
          
          {[
            { icon: Users, label: "Patient Records", desc: "View all patients", path: "/patients", color: "hover:border-primary/50 hover:bg-primary/5" },
            { icon: Brain, label: "AI Diagnosis", desc: "Symptom analysis", path: "/chat", color: "hover:border-secondary/50 hover:bg-secondary/5" },
            { icon: Stethoscope, label: "Treatment Check", desc: "Verify treatments", path: "/treatment", color: "hover:border-accent/50 hover:bg-accent/5" },
            { icon: TrendingUp, label: "Statistics", desc: `${discharged} discharged`, path: "/dashboard", color: "hover:border-neon-orange/50 hover:bg-neon-orange/5" },
          ].map((item, i) => (
            <motion.button
              key={item.path + item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              whileHover={{ scale: 1.03, x: 4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 p-4 rounded-lg border border-border transition-all ${item.color}`}
            >
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <item.icon className="w-5 h-5 text-foreground" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </motion.button>
          ))}

          {/* Live indicator */}
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 justify-center pt-4 border-t border-border"
          >
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono text-muted-foreground">LIVE MONITORING ACTIVE</span>
          </motion.div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;

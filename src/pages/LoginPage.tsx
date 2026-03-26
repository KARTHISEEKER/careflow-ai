import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Shield, CheckCircle, XCircle, Hospital, User, Lock, ArrowRight, Loader2 } from "lucide-react";

const LoginPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"verify" | "login">("verify");
  const [hospitalCode, setHospitalCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [verifyError, setVerifyError] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const validCodes = ["HOSP001", "HOSP002", "MED2024", "HC1234"];

  const handleVerify = () => {
    setIsVerifying(true);
    setVerifyError(false);
    setTimeout(() => {
      if (validCodes.includes(hospitalCode.toUpperCase())) {
        setVerified(true);
        setTimeout(() => setStep("login"), 1200);
      } else {
        setVerifyError(true);
      }
      setIsVerifying(false);
    }, 1500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      localStorage.setItem("hms-auth", "true");
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden grid-pattern">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 bg-primary/20 rounded-full"
            style={{ left: `${15 + i * 20}%`, height: "100px" }}
            animate={{ y: ["-100%", "100vh"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8, ease: "linear" }}
          />
        ))}
      </div>

      {/* Rotating ring */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full border border-primary/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full border border-secondary/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <AnimatePresence mode="wait">
        {step === "verify" ? (
          <motion.div
            key="verify"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.5 }}
            className="glass neon-glow-cyan rounded-2xl p-8 w-full max-w-md relative z-10"
          >
            <motion.div
              className="flex justify-center mb-6"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center neon-glow-cyan">
                <Shield className="w-10 h-10 text-primary" />
              </div>
            </motion.div>

            <h1 className="text-2xl font-display font-bold text-center mb-2 neon-text-cyan text-primary">
              HOSPITAL VERIFICATION
            </h1>
            <p className="text-center text-muted-foreground mb-6 text-sm">
              Enter your hospital registration code to verify authenticity
            </p>

            <div className="space-y-4">
              <div className="relative">
                <Hospital className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={hospitalCode}
                  onChange={(e) => { setHospitalCode(e.target.value); setVerifyError(false); }}
                  placeholder="Enter Hospital Code (e.g. HOSP001)"
                  className="w-full pl-11 pr-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono text-sm"
                />
              </div>

              <AnimatePresence>
                {verified && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="flex items-center gap-2 text-accent p-3 rounded-lg bg-accent/10 neon-glow-green"
                  >
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium text-sm">Hospital Verified Successfully!</span>
                  </motion.div>
                )}
                {verifyError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="flex items-center gap-2 text-destructive p-3 rounded-lg bg-destructive/10"
                  >
                    <XCircle className="w-5 h-5" />
                    <span className="font-medium text-sm">Invalid code. Try: HOSP001</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 25px hsl(185 100% 50% / 0.3)" }}
                whileTap={{ scale: 0.98 }}
                onClick={handleVerify}
                disabled={!hospitalCode || isVerifying}
                className="w-full py-3 bg-primary text-primary-foreground font-display font-semibold rounded-lg disabled:opacity-50 flex items-center justify-center gap-2 transition-all"
              >
                {isVerifying ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    VERIFY HOSPITAL
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </div>

            <p className="text-center text-muted-foreground text-xs mt-4">
              Demo codes: HOSP001, HOSP002, MED2024, HC1234
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.5 }}
            className="glass neon-glow-purple rounded-2xl p-8 w-full max-w-md relative z-10"
          >
            <motion.div
              className="flex justify-center mb-6"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center neon-glow-purple">
                <Lock className="w-10 h-10 text-secondary" />
              </div>
            </motion.div>

            <h1 className="text-2xl font-display font-bold text-center mb-2 neon-text-purple text-secondary">
              SECURE LOGIN
            </h1>
            <p className="text-center text-muted-foreground mb-6 text-sm">
              Access the Hospital Management System
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="w-full pl-11 pr-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-11 pr-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: "0 0 25px hsl(260 80% 60% / 0.3)" }}
                whileTap={{ scale: 0.98 }}
                disabled={!username || !password}
                className="w-full py-3 bg-secondary text-secondary-foreground font-display font-semibold rounded-lg disabled:opacity-50 flex items-center justify-center gap-2 transition-all"
              >
                ACCESS SYSTEM
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </form>

            <p className="text-center text-muted-foreground text-xs mt-4">
              Enter any username & password to continue
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LoginPage;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Stethoscope, CheckCircle, AlertTriangle, ArrowRight, Loader2, RotateCcw, Sparkles } from "lucide-react";
import AppLayout from "@/components/AppLayout";

interface TreatmentResult {
  isCorrect: boolean;
  analysis: string;
  suggestion: string;
  confidence: number;
}

const treatmentDB: Record<string, { correct: string[]; suggestion: string }> = {
  pneumonia: { correct: ["antibiotics", "amoxicillin", "azithromycin", "oxygen", "iv"], suggestion: "Standard: Amoxicillin 500mg TDS + Azithromycin 500mg OD for 5-7 days. Add O2 therapy if SpO2 <94%. Consider chest physiotherapy." },
  diabetes: { correct: ["metformin", "insulin", "diet", "exercise", "glipizide"], suggestion: "Metformin 500mg BD as first-line. Add Glipizide if HbA1c >7.5%. Insulin if oral meds inadequate. Dietary counseling essential." },
  migraine: { correct: ["sumatriptan", "ibuprofen", "paracetamol", "triptan"], suggestion: "Acute: Sumatriptan 50mg + Ibuprofen 400mg. Preventive: Propranolol 40mg BD or Topiramate 25mg. Avoid triggers." },
  dengue: { correct: ["paracetamol", "fluids", "iv fluids", "platelet", "ors"], suggestion: "Paracetamol 650mg QID. IV NS/RL if platelets <50k. NO NSAIDs/Aspirin. Daily CBC monitoring. Watch for warning signs." },
  asthma: { correct: ["salbutamol", "inhaler", "steroid", "prednisolone", "budesonide"], suggestion: "Salbutamol 2 puffs PRN. Budesonide 200mcg BD for maintenance. Prednisolone 40mg x5 days for exacerbation." },
  hypertension: { correct: ["amlodipine", "losartan", "ace inhibitor", "beta blocker", "lisinopril"], suggestion: "Amlodipine 5mg OD or Losartan 50mg OD first-line. Add HCTZ 12.5mg if BP uncontrolled. Target <130/80." },
  appendicitis: { correct: ["surgery", "appendectomy", "antibiotics", "laparoscopic"], suggestion: "Laparoscopic appendectomy is gold standard. Pre-op: Ceftriaxone 1g + Metronidazole 500mg IV. NPO status." },
};

const TreatmentPage = () => {
  const [disease, setDisease] = useState("");
  const [treatment, setTreatment] = useState("");
  const [result, setResult] = useState<TreatmentResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const handleCheck = () => {
    if (!disease.trim() || !treatment.trim()) return;
    setIsChecking(true);
    setResult(null);

    setTimeout(() => {
      const diseaseKey = Object.keys(treatmentDB).find(k => disease.toLowerCase().includes(k));
      if (diseaseKey) {
        const db = treatmentDB[diseaseKey];
        const treatmentWords = treatment.toLowerCase().split(/\s+/);
        const matches = db.correct.filter(c => treatmentWords.some(w => w.includes(c) || c.includes(w)));
        const confidence = Math.min(95, Math.round((matches.length / db.correct.length) * 100) + 20);
        const isCorrect = matches.length >= 2;

        setResult({
          isCorrect,
          analysis: isCorrect
            ? `Treatment aligns with standard protocols for ${diseaseKey}. ${matches.length} key elements identified.`
            : `Treatment may be suboptimal for ${diseaseKey}. Only ${matches.length} standard element(s) matched.`,
          suggestion: db.suggestion,
          confidence,
        });
      } else {
        setResult({
          isCorrect: false,
          analysis: "Disease not found in our database. Please verify the condition name.",
          suggestion: "Please consult a specialist for conditions outside our knowledge base. Consider referral to relevant department.",
          confidence: 0,
        });
      }
      setIsChecking(false);
    }, 2000);
  };

  const handleReset = () => {
    setDisease("");
    setTreatment("");
    setResult(null);
  };

  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-display font-bold neon-text-cyan text-primary mb-2">TREATMENT VERIFICATION</h1>
        <p className="text-muted-foreground font-mono text-sm">AI-powered treatment plan analysis & suggestions</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-6"
        >
          <h2 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-secondary" /> ENTER DETAILS
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground font-mono mb-2 block">DISEASE / CONDITION</label>
              <input
                value={disease}
                onChange={(e) => setDisease(e.target.value)}
                placeholder="e.g., Pneumonia, Diabetes, Migraine..."
                className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-mono mb-2 block">CURRENT TREATMENT PLAN</label>
              <textarea
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                placeholder="Describe the treatment being administered..."
                rows={5}
                className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all resize-none"
              />
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCheck}
                disabled={!disease.trim() || !treatment.trim() || isChecking}
                className="flex-1 py-3 bg-secondary text-secondary-foreground font-display font-semibold rounded-lg disabled:opacity-50 flex items-center justify-center gap-2 neon-glow-purple transition-all"
              >
                {isChecking ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    VERIFY TREATMENT
                  </>
                )}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleReset}
                className="px-4 py-3 bg-muted text-foreground rounded-lg font-display font-semibold transition-all"
              >
                <RotateCcw className="w-5 h-5" />
              </motion.button>
            </div>

            <p className="text-xs text-muted-foreground font-mono text-center">
              Try: Disease: "Pneumonia" / Treatment: "Antibiotics amoxicillin and oxygen therapy"
            </p>
          </div>
        </motion.div>

        {/* Result */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-6"
        >
          <h2 className="font-display font-semibold text-lg text-foreground mb-4">AI ANALYSIS</h2>

          <AnimatePresence mode="wait">
            {isChecking && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 rounded-full border-2 border-secondary border-t-transparent mb-4"
                />
                <p className="font-mono text-sm text-muted-foreground">Analyzing treatment protocol...</p>
              </motion.div>
            )}

            {!isChecking && !result && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                  <Stethoscope className="w-16 h-16 text-muted-foreground/30 mb-4" />
                </motion.div>
                <p className="text-muted-foreground font-mono text-sm">Enter disease and treatment to begin analysis</p>
              </motion.div>
            )}

            {!isChecking && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Status */}
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className={`p-4 rounded-lg border flex items-center gap-3 ${
                    result.isCorrect
                      ? "bg-accent/10 border-accent/30 neon-glow-green"
                      : "bg-neon-orange/10 border-neon-orange/30"
                  }`}
                >
                  {result.isCorrect ? (
                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-neon-orange flex-shrink-0" />
                  )}
                  <div>
                    <p className={`font-display font-bold text-sm ${result.isCorrect ? "text-accent" : "text-neon-orange"}`}>
                      {result.isCorrect ? "TREATMENT ALIGNED" : "TREATMENT NEEDS REVIEW"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{result.analysis}</p>
                  </div>
                </motion.div>

                {/* Confidence */}
                {result.confidence > 0 && (
                  <div className="bg-muted/30 rounded-lg p-4 border border-border">
                    <p className="text-xs text-muted-foreground font-mono mb-2">CONFIDENCE SCORE</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${result.confidence}%` }}
                          transition={{ duration: 1, delay: 0.3 }}
                          className={`h-full rounded-full ${result.confidence > 60 ? "bg-accent" : "bg-neon-orange"}`}
                        />
                      </div>
                      <span className="font-display font-bold text-sm text-foreground">{result.confidence}%</span>
                    </div>
                  </div>
                )}

                {/* Suggestion */}
                <div className="bg-secondary/10 rounded-lg p-4 border border-secondary/30">
                  <p className="text-xs text-muted-foreground font-mono mb-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> AI RECOMMENDED TREATMENT
                  </p>
                  <p className="text-sm text-foreground leading-relaxed">{result.suggestion}</p>
                </div>

                <p className="text-xs text-muted-foreground font-mono text-center">
                  ⚠️ AI suggestions are for reference only. Always follow clinical guidelines.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default TreatmentPage;

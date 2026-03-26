import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";
import AppLayout from "@/components/AppLayout";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const symptomDB: Record<string, { disease: string; medicine: string; advice: string }> = {
  "fever,cough,shortness of breath": { disease: "Pneumonia", medicine: "Amoxicillin 500mg, Azithromycin", advice: "Chest X-ray recommended. Hydration and rest essential." },
  "fever,cough": { disease: "Upper Respiratory Infection", medicine: "Paracetamol 500mg, Dextromethorphan", advice: "Rest, warm fluids. If persists >7 days, seek follow-up." },
  "headache,sensitivity to light,nausea": { disease: "Migraine", medicine: "Sumatriptan 50mg, Ibuprofen 400mg", advice: "Avoid triggers. Dark, quiet room during episodes." },
  "chest pain,palpitations,dizziness": { disease: "Cardiac Arrhythmia", medicine: "Metoprolol 25mg, Amiodarone (if severe)", advice: "ECG and Holter monitor recommended. Avoid caffeine." },
  "abdominal pain,nausea,fever": { disease: "Appendicitis / Gastroenteritis", medicine: "If appendicitis: surgery. If gastro: ORS, Ondansetron", advice: "Ultrasound abdomen urgently if pain in right lower quadrant." },
  "frequent urination,fatigue,blurred vision": { disease: "Type 2 Diabetes", medicine: "Metformin 500mg, lifestyle changes", advice: "Blood sugar monitoring, HbA1c test, dietary counseling." },
  "joint pain,fever,rash": { disease: "Dengue Fever", medicine: "Paracetamol (NO aspirin/ibuprofen), IV fluids", advice: "CBC with platelet count daily. Watch for warning signs." },
  "swelling,fatigue,decreased urine": { disease: "Chronic Kidney Disease", medicine: "ACE inhibitors, Furosemide if needed", advice: "Renal function tests, dietary sodium restriction." },
  "wheezing,cough,shortness of breath": { disease: "COPD / Asthma Exacerbation", medicine: "Salbutamol inhaler, Prednisolone 40mg", advice: "Pulmonary function test. Smoking cessation if applicable." },
  "fever,headache": { disease: "Viral Fever / Flu", medicine: "Paracetamol 650mg, rest and fluids", advice: "If symptoms worsen or last >5 days, blood tests recommended." },
};

function findDiagnosis(input: string): { disease: string; medicine: string; advice: string } | null {
  const words = input.toLowerCase().replace(/[,.\n]/g, " ").split(/\s+/).filter(Boolean);
  let bestMatch: { key: string; score: number; result: any } | null = null;

  for (const [key, result] of Object.entries(symptomDB)) {
    const symptoms = key.split(",");
    const score = symptoms.filter(s => words.some(w => s.includes(w) || w.includes(s))).length;
    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { key, score, result };
    }
  }
  return bestMatch ? bestMatch.result : null;
}

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "🏥 **MEDIX AI Diagnostic Assistant**\n\nDescribe your symptoms and I'll analyze potential conditions, recommend medications, and suggest next steps.\n\nExample: *\"I have fever, cough, and shortness of breath\"*" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const diagnosis = findDiagnosis(userMsg);
      let response: string;
      if (diagnosis) {
        response = `🔬 **Diagnosis Analysis**\n\n**Probable Condition:** ${diagnosis.disease}\n\n💊 **Recommended Medicine:**\n${diagnosis.medicine}\n\n📋 **Medical Advice:**\n${diagnosis.advice}\n\n⚠️ *This is an AI suggestion. Always consult a qualified physician for final diagnosis.*`;
      } else {
        response = "I couldn't identify a specific condition from those symptoms. Please try describing your symptoms more clearly.\n\n**Common symptoms to mention:**\n• Fever, cough, headache\n• Pain location and type\n• Duration of symptoms\n• Any associated symptoms (nausea, dizziness, etc.)";
      }
      setMessages(prev => [...prev, { role: "assistant", content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-3xl font-display font-bold neon-text-cyan text-primary mb-2">AI DIAGNOSIS</h1>
        <p className="text-muted-foreground font-mono text-sm">Symptom analysis & medication suggestions</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-xl flex flex-col h-[calc(100vh-220px)] overflow-hidden"
      >
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === "assistant" ? "bg-primary/20 neon-glow-cyan" : "bg-secondary/20 neon-glow-purple"
                  }`}
                >
                  {msg.role === "assistant" ? <Bot className="w-4 h-4 text-primary" /> : <User className="w-4 h-4 text-secondary" />}
                </motion.div>
                <div className={`max-w-[75%] rounded-xl px-4 py-3 text-sm ${
                  msg.role === "assistant"
                    ? "bg-muted/50 border border-border text-foreground"
                    : "bg-secondary/20 border border-secondary/30 text-foreground"
                }`}>
                  {msg.content.split("\n").map((line, j) => (
                    <p key={j} className={`${j > 0 ? "mt-1" : ""} ${line.startsWith("**") ? "font-semibold" : ""}`}>
                      {line.replace(/\*\*/g, "").replace(/\*/g, "")}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3 items-center"
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center neon-glow-cyan">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <div className="bg-muted/50 border border-border rounded-xl px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-primary animate-spin" />
                <span className="text-sm text-muted-foreground font-mono">Analyzing symptoms...</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-border p-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Describe your symptoms..."
                className="w-full pl-10 pr-4 py-3 bg-input border border-border rounded-lg text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="px-4 py-3 bg-primary text-primary-foreground rounded-lg disabled:opacity-50 neon-glow-cyan transition-all"
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </AppLayout>
  );
};

export default ChatPage;

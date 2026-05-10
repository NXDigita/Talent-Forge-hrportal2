import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, ShieldCheck, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";

export default function CredentialVerifier() {
  const [hash, setHash] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<"none"|"verified"|"error">("none");

  const handleVerify = () => {
    if (!hash) return;
    setLoading(true);
    setResult("none");
    setTimeout(() => {
      setLoading(false);
      if (hash.includes("0x") || hash.includes("arjun")) {
        setResult("verified");
      } else {
        setResult("error");
      }
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto pt-10 pb-20">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShieldCheck className="w-8 h-8 text-purple-600" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">Verify Candidate Credential</h1>
        <p className="text-muted-foreground mt-2 text-lg">Verify blockchain-backed simulation scores instantly.</p>
      </div>

      <div className="bg-white border border-border rounded-xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="Enter Token ID (e.g. 0x9f3a...d21c)"
            value={hash}
            onChange={(e) => setHash(e.target.value)}
            className="w-full h-14 px-4 rounded-lg bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-primary/20 outline-none font-mono text-lg transition-all"
          />
          <Button 
            size="lg" 
            className="w-full h-14 text-lg font-bold shadow-sm"
            onClick={handleVerify}
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Verifying on Polygon PoS...
              </span>
            ) : (
              <span className="flex items-center gap-2"><Search className="w-5 h-5"/> Verify Credential</span>
            )}
          </Button>
        </div>
      </div>

      {result === "verified" && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="mt-8 bg-[#DCFCE7] border-2 border-[#86EFAC] rounded-xl p-6 md:p-8 shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-20 pointer-events-none">
            <CheckCircle2 className="w-32 h-32 text-green-600" />
          </div>
          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-green-800 font-black text-xl tracking-tight mb-2">
              <CheckCircle2 className="w-6 h-6" /> CREDENTIAL VERIFIED
            </div>
            
            <div className="space-y-3">
              <div className="flex flex-col">
                <span className="text-green-800/70 text-xs font-bold uppercase tracking-wider">Candidate</span>
                <span className="font-bold text-green-950 text-lg">Arjun Kumar · ECE Expert · Coimbatore</span>
              </div>
              <div className="flex flex-col">
                <span className="text-green-800/70 text-xs font-bold uppercase tracking-wider">Credential</span>
                <span className="font-bold text-green-950 text-lg flex items-center gap-2">
                  ⚡ IoT Systems Expert <span className="px-2 py-0.5 bg-green-200 text-green-800 rounded text-sm">Score: 98/100</span>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="flex flex-col">
                  <span className="text-green-800/70 text-xs font-bold uppercase tracking-wider">Issued</span>
                  <span className="font-medium text-green-900">18 Jan 2025</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-green-800/70 text-xs font-bold uppercase tracking-wider">Issuer</span>
                  <span className="font-medium text-green-900">Talent Forge CIE Engine v2.0</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-green-800/70 text-xs font-bold uppercase tracking-wider">Chain</span>
                  <span className="font-medium text-green-900">Polygon PoS · Block 47821093</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-green-800/70 text-xs font-bold uppercase tracking-wider">Token Hash</span>
                  <span className="font-mono font-bold text-[#7C3AED] text-sm break-all">{hash || "0x9f3a...d21c"}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-green-200/50 flex flex-col sm:flex-row gap-3">
              <Button className="flex-1 bg-green-700 hover:bg-green-800 text-white font-bold">
                View Full Profile →
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent border-green-700 text-green-800 hover:bg-green-100 font-bold">
                View on PolygonScan <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <p className="text-center text-xs font-semibold text-green-700 mt-2">Auto-graded · No manual override · Tamper-proof</p>
          </div>
        </motion.div>
      )}

      {result === "error" && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-8 bg-red-50 border-2 border-red-200 rounded-xl p-8 text-center"
        >
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-red-900 mb-2">Credential Not Found</h3>
          <p className="text-red-700">The token ID you entered does not match any verified credentials in our registry. Please check the hash and try again.</p>
        </motion.div>
      )}
    </div>
  );
}

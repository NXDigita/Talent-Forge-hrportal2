import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import toast from "react-hot-toast";

export default function PostProject() {
  const [, setLocation] = useLocation();
  const [minTfes, setMinTfes] = useState([75]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Project posted! AI matching in progress...");
    setTimeout(() => setLocation("/pipeline"), 1500);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Post New Project</h1>
        <p className="text-muted-foreground mt-2">Define requirements and let our CIE Engine match you with verified talent.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section 1 */}
        <div className="bg-white border border-border rounded-xl p-6 shadow-sm space-y-5">
          <h2 className="text-lg font-bold border-b border-border pb-3">1. Project Details</h2>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground">Project Title</label>
            <input required type="text" placeholder="e.g. ESP32 Sensor Firmware" className="w-full h-10 px-3 rounded-md bg-gray-50 border border-border focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground">Description</label>
            <textarea required rows={4} placeholder="Describe the problem, constraints, and deliverables..." className="w-full p-3 rounded-md bg-gray-50 border border-border focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Domain</label>
              <select className="w-full h-10 px-3 rounded-md bg-gray-50 border border-border text-sm outline-none focus:ring-2 focus:ring-primary/20">
                <option>ECE</option>
                <option>EEE</option>
                <option>Mechanical</option>
                <option>CS / Data Science</option>
                <option>Business</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Estimated Duration (days)</label>
              <input required type="number" min="1" placeholder="e.g. 14" className="w-full h-10 px-3 rounded-md bg-gray-50 border border-border focus:ring-2 focus:ring-primary/20 outline-none text-sm" />
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="bg-white border border-border rounded-xl p-6 shadow-sm space-y-5">
          <h2 className="text-lg font-bold border-b border-border pb-3">2. Budget & Escrow</h2>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground">Fixed Budget (₹)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono font-bold text-gray-500">₹</span>
              <input required type="number" min="1000" placeholder="25000" className="w-full h-12 pl-8 pr-3 rounded-md bg-gray-50 border border-border focus:ring-2 focus:ring-primary/20 outline-none font-mono text-lg font-bold" />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <div>
              <h4 className="font-bold text-blue-900 text-sm">Activate Smart Escrow</h4>
              <p className="text-xs text-blue-700 mt-1">Funds are locked in smart contract and released only on milestone delivery.</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="space-y-3 pt-2">
            <label className="text-sm font-bold text-foreground">Payment Model</label>
            <div className="grid grid-cols-2 gap-3">
              <label className="border border-primary bg-primary/5 rounded-lg p-3 cursor-pointer flex items-start gap-3">
                <input type="radio" name="payModel" defaultChecked className="mt-1" />
                <div>
                  <span className="block font-bold text-sm text-primary">Milestone-based</span>
                  <span className="block text-xs text-muted-foreground mt-0.5">Pay in chunks (e.g. 30/40/30)</span>
                </div>
              </label>
              <label className="border border-border hover:bg-gray-50 rounded-lg p-3 cursor-pointer flex items-start gap-3">
                <input type="radio" name="payModel" className="mt-1" />
                <div>
                  <span className="block font-bold text-sm text-foreground">On Completion</span>
                  <span className="block text-xs text-muted-foreground mt-0.5">Pay 100% at the end</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="bg-white border border-border rounded-xl p-6 shadow-sm space-y-5">
          <h2 className="text-lg font-bold border-b border-border pb-3">3. AI Matching Preferences</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-foreground">Minimum TFES Score Required</label>
              <span className="font-mono font-bold text-[#7C3AED] bg-purple-50 px-2 py-1 rounded text-sm">{minTfes[0]}/100</span>
            </div>
            <Slider value={minTfes} onValueChange={setMinTfes} min={50} max={100} step={1} className="py-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Location Preference</label>
              <select className="w-full h-10 px-3 rounded-md bg-gray-50 border border-border text-sm outline-none focus:ring-2 focus:ring-primary/20">
                <option>Remote (Anywhere)</option>
                <option>All India</option>
                <option>Tamil Nadu Only</option>
                <option>Karnataka Only</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Target Tier</label>
              <select className="w-full h-10 px-3 rounded-md bg-gray-50 border border-border text-sm outline-none focus:ring-2 focus:ring-primary/20">
                <option>Practitioner & Above</option>
                <option>Expert & Above</option>
                <option>Any Tier</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button type="button" variant="outline" size="lg" className="flex-1 font-bold text-teal-700 border-teal-200 hover:bg-teal-50">
            Preview AI Matches →
          </Button>
          <Button type="submit" size="lg" className="flex-1 font-bold shadow-sm">
            Post & Activate Escrow →
          </Button>
        </div>
      </form>
    </motion.div>
  );
}

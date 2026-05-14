"use client";
import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Save, Landmark, Hash, Layers } from "lucide-react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";

export default function FundFormPage() {
  const router = useRouter();
  const { fund_id } = useParams(); // Used for the PUT route if editing
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fund_name: "",
    fund_code: "",
    fund_type: "",
    amc_id: ""
  });

  const handleChange = (e) =>
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.name === "amc_id" ? Number(e.target.value) : e.target.value,
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await apiFetch("/funds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      router.push("/funds");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
    <div className="flex min-h-screen bg-[#08090b] text-white">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="p-8 lg:p-12 max-w-3xl mx-auto w-full">
          <Link href="/funds" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8 group text-sm">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Funds
          </Link>

          <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
            {fund_id ? "Edit Fund Details" : "Register New Fund"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6 bg-[#101216] border border-white/5 p-8 rounded-lg shadow-2xl">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Fund Display Name</label>
              <div className="relative">
                <Landmark className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input type="text" name="fund_name" required value={formData.fund_name} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 focus:border-sky-400 outline-none transition-all" placeholder="e.g. Nippon India Growth Fund" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Unique Fund Code</label>
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input type="text" name="fund_code" required value={formData.fund_code} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 focus:border-sky-400 outline-none transition-all" placeholder="e.g. LF101" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Fund Category</label>
                <div className="relative">
                  <Layers className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <select name="fund_type" required value={formData.fund_type} onChange={handleChange} className="w-full bg-[#151922] border border-white/10 rounded-lg pl-12 pr-4 py-3.5 focus:border-sky-400 outline-none transition-all appearance-none">
                    <option value="">Select Type</option>
                    <option value="Equity">Equity</option>
                    <option value="Debt">Debt</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Index">Index</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Assign AMC ID</label>
              <input type="number" name="amc_id" required value={formData.amc_id} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 focus:border-sky-400 outline-none transition-all" placeholder="Enter AMC ID from the registry" />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-white text-black font-bold py-4 rounded-lg hover:scale-[1.01] transition-all flex justify-center gap-2 mt-4">
              {loading ? "Processing..." : <><Save size={20}/> {fund_id ? "Update Fund" : "Create Fund"}</>}
            </button>
          </form>
        </main>
        <Footer />
      </div>
    </div>
    </ProtectedRoute>
  );
}

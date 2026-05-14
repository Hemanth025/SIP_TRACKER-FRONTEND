"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Play, History, RefreshCw, ArrowLeft } from "lucide-react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";

export default function SIPDetailsPage() {
  const { sip_id } = useParams();
  const [sip, setSip] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchSip = async () => {
      try {
        const data = await apiFetch(`/sips/${sip_id}`);
        setSip(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchSip();
  }, [sip_id]);

  const handleProcess = async () => {
    setProcessing(true);
    try {
      await apiFetch(`/sips/${sip_id}/process`, { method: "POST" });
      alert("Execution Triggered!");
    } catch (error) {
      alert(error.message || "Unable to process SIP");
    } finally {
      setProcessing(false);
    }
  };

  if (!sip) return <div className="min-h-screen bg-[#08090b] flex items-center justify-center">Loading...</div>;

  return (
    <ProtectedRoute>
    <div className="flex min-h-screen bg-[#08090b] text-white">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="p-8 lg:p-12 max-w-4xl mx-auto w-full">
          <Link href="/sip" className="flex items-center gap-2 text-gray-500 mb-8 text-sm hover:text-white">
            <ArrowLeft size={16} /> Back to SIPs
          </Link>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg p-8 mb-8 relative overflow-hidden">
            <div className="relative z-10">
              <h1 className="text-3xl font-black">{sip.fund_name}</h1>
              <div className="mt-8 grid grid-cols-2 gap-8">
                <div>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest opacity-70">Monthly SIP</p>
                  <p className="text-3xl font-black mt-1">Rs. {sip.sip_amount.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest opacity-70">Billing Cycle</p>
                  <p className="text-3xl font-black mt-1">Day {sip.sip_date}</p>
                </div>
              </div>
            </div>
            <RefreshCw className="absolute -right-5 -bottom-5 w-48 h-48 text-white/10" />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <button onClick={handleProcess} disabled={processing} className="bg-white text-black font-bold py-5 rounded-lg flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all">
              <Play size={20} fill="black" /> {processing ? "Processing..." : "Trigger Process"}
            </button>
            <Link href={`/sip/${sip_id}/transactions`} className="bg-[#101216] border border-white/10 text-white font-bold py-5 rounded-lg flex items-center justify-center gap-3 hover:bg-[#151922] transition-all">
              <History size={20} /> Execution History
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </div>
    </ProtectedRoute>
  );
}

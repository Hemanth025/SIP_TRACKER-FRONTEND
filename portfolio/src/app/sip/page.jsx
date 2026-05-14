"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Plus, ChevronRight, RefreshCw } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";

export default function SIPListPage() {
  const [sips, setSips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSIPs = async () => {
      try {
        const data = await apiFetch("/sips");
        setSips(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSIPs();
  }, []);

  return (
    <ProtectedRoute>
    <div className="flex min-h-screen bg-[#08090b] text-white">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 p-8 lg:p-12 max-w-7xl mx-auto w-full">
          
          <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                Your SIPs
              </h1>
              <p className="text-gray-500 mt-2 font-medium font-sans">
                Manage your recurring automated investments
              </p>
            </div>
            <Link 
              href="/sip/create" 
              className="bg-white hover:bg-gray-200 text-black px-6 py-3 rounded-lg font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
            >
              <Plus size={20} /> New SIP
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {loading ? (
              <div className="text-center py-20 text-gray-500 animate-pulse">Loading investments...</div>
            ) : sips.length > 0 ? (
              sips.map((sip) => (
                <Link key={sip.sip_id} href={`/sip/${sip.sip_id}`}>
                  <div className="group bg-[#101216] border border-white/5 p-6 rounded-lg flex items-center justify-between hover:bg-[#151922] hover:border-white/10 transition-all cursor-pointer">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-sky-400 group-hover:rotate-180 transition-transform duration-700">
                        <RefreshCw size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{sip.fund_name}</h3>
                        <p className="text-sm text-gray-500">Day {sip.sip_date} of every month</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-12">
                      <div className="text-right">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Monthly Amount</p>
                        <p className="text-xl font-bold mt-1 tabular-nums">Rs. {sip.sip_amount.toLocaleString('en-IN')}</p>
                      </div>
                      <ChevronRight className="text-gray-700 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-20 bg-[#101216] rounded-lg border border-dashed border-white/10">
                <p className="text-gray-500">No active SIPs found. Start your first investment today!</p>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </div>
    </ProtectedRoute>
  );
}

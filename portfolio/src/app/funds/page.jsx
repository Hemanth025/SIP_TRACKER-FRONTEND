"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Plus, Edit3, Landmark, Tag, Hash } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";

export default function FundsListPage() {
  const [funds, setFunds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFunds = async () => {
      try {
        const data = await apiFetch("/funds");
        setFunds(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFunds();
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
                Mutual Funds
              </h1>
              <p className="text-gray-500 mt-2 font-medium">
                Manage the fund directory and investment options
              </p>
            </div>
            <Link 
              href="/funds/create" 
              className="bg-white hover:bg-gray-200 text-black px-6 py-3 rounded-lg font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
            >
              <Plus size={20} /> Add New Fund
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full text-center py-20 text-gray-500 animate-pulse uppercase tracking-widest text-xs">
                Refreshing Fund Directory...
              </div>
            ) : funds.length > 0 ? (
              funds.map((fund) => (
                <div key={fund.fund_id} className="bg-[#101216] border border-white/5 p-6 rounded-lg flex flex-col justify-between hover:bg-[#151922] transition-all group">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-blue-500/10 rounded-lg text-sky-400">
                        <Landmark size={24} />
                      </div>
                      <Link href={`/funds/edit/${fund.fund_id}`} className="text-gray-600 hover:text-white transition-colors">
                        <Edit3 size={18} />
                      </Link>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{fund.fund_name}</h3>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest flex items-center gap-2">
                      <Tag size={12} /> {fund.fund_type}
                    </p>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter">Fund Code</p>
                      <p className="text-sm font-mono text-gray-300">{fund.fund_code}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter">AMC ID</p>
                      <p className="text-sm font-semibold text-sky-300">#{fund.amc_id}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20 bg-[#101216] rounded-lg border border-dashed border-white/10">
                <p className="text-gray-500">No mutual funds found in the system.</p>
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

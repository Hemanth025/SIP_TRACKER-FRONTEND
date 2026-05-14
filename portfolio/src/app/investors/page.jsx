"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";
import { Mail, Phone, MapPin, UserRound } from "lucide-react";

export default function InvestorsPage() {
  const [investors, setInvestors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvestors = async () => {
      try {
        const data = await apiFetch("/investors");
        setInvestors(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching investors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInvestors();
  }, []);

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-[#08090b] text-white">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="flex-1 p-8 lg:p-12 max-w-7xl mx-auto w-full">
            <div className="mb-10">
              <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                Investors
              </h1>
              <p className="text-gray-500 mt-2 font-medium">
                Registered investor directory
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {loading ? (
                <div className="col-span-full text-center py-20 text-gray-500 animate-pulse uppercase tracking-widest text-xs">
                  Loading investors...
                </div>
              ) : investors.length > 0 ? (
                investors.map((investor) => (
                  <div key={investor.investor_id} className="bg-[#101216] border border-white/5 rounded-lg p-6 hover:bg-[#151922] transition-all">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-lg bg-blue-500/10 text-sky-400 flex items-center justify-center">
                        <UserRound size={24} />
                      </div>
                      <div>
                        <h2 className="font-bold text-lg">
                          {investor.first_name} {investor.last_name}
                        </h2>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                          Investor #{investor.investor_id}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 text-sm text-gray-400">
                      <p className="flex items-center gap-3">
                        <Phone size={16} className="text-sky-400" />
                        {investor.phone || "N/A"}
                      </p>
                      <p className="flex items-center gap-3">
                        <Mail size={16} className="text-sky-400" />
                        User #{investor.user_id}
                      </p>
                      <p className="flex items-center gap-3">
                        <MapPin size={16} className="text-sky-400" />
                        {investor.address || "N/A"}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-20 bg-[#101216] rounded-lg border border-dashed border-white/10">
                  <p className="text-gray-500">No investors found.</p>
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

"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch, getStoredUser, getToken } from "@/lib/api";

import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

export default function PortfolioPage() {
  const [investor, setInvestor] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchPortfolio = async () => {

        try {

            const token = getToken();
            const user = getStoredUser();

            const investorId = user?.investor_id;

            if (!token || !investorId) {
                console.error("Token or Investor ID missing");
                setLoading(false);
                return;
            }

            // FETCH INVESTOR DETAILS
            const investorData = await apiFetch(`/investors/${investorId}`);
            setInvestor(investorData.investor || investorData.data || investorData);

            // FETCH HOLDINGS
            const holdingsData = await apiFetch(`/investors/${investorId}/holdings`);
            const backendHoldings = holdingsData.holdings || holdingsData.data || holdingsData || [];
            setHoldings(
              backendHoldings.map((holding) => ({
                ...holding,
                average_purchase_nav: holding.latest_nav || holding.average_purchase_nav,
                current_value:
                  Number(holding.current_value || 0) ||
                  Number(holding.total_units || 0) * Number(holding.latest_nav || holding.average_purchase_nav || 0),
              }))
            );

        }
        catch (error) {

            console.error("Portfolio Fetch Error:", error);

            setInvestor(null);

            setHoldings([]);
        }
        finally {

            setLoading(false);
        }
    };

    fetchPortfolio();

}, []);


  if (loading) {
    return (
      <div className="min-h-screen bg-[#08090b] flex items-center justify-center text-gray-500 uppercase tracking-widest text-xs animate-pulse">
        Securing Portfolio Access...
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-[#08090b] text-white">
        <Sidebar />

        <div className="flex flex-col flex-1 relative">
          <Header />

          <main className="flex-1 p-8 lg:p-12 max-w-7xl mx-auto w-full">
            {/* INVESTOR PROFILE */}
            <div className="mb-12">
              <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                Investor Profile
              </h1>

              <div className="bg-[#101216] border border-white/5 rounded-lg p-8 shadow-2xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  {/* USER CARD */}
                  <div className="flex flex-col items-center md:items-start text-center md:text-left">
                    <div className="w-24 h-24 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-3xl font-black mb-4 shadow-xl shadow-blue-600/20">
                      {investor?.first_name?.charAt(0) || ""}
                      {investor?.last_name?.charAt(0) || ""}
                    </div>

                    <h2 className="text-2xl font-bold">
                      {investor?.first_name || "Unknown"}{" "}
                      {investor?.last_name || ""}
                    </h2>

                    <p className="text-sky-400 font-semibold text-sm mt-1 uppercase tracking-widest">
                      Verified Investor
                    </p>
                  </div>

                  {/* CONTACT */}
                  <div className="space-y-4 py-2">
                    <div className="flex items-center gap-3 text-gray-400">
                      <Mail size={18} className="text-sky-400" />
                      <span className="text-sm">
                        {investor?.email || "N/A"}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-400">
                      <Phone size={18} className="text-sky-400" />
                      <span className="text-sm">
                        {investor?.phone || "N/A"}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-400">
                      <MapPin size={18} className="text-sky-400" />
                      <span className="text-sm">
                        {investor?.addr_details ||
                          investor?.address ||
                          "N/A"}
                      </span>
                    </div>
                  </div>

                  {/* KYC */}
                  <div className="bg-white/5 rounded-lg p-6 border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <ShieldCheck
                        size={12}
                        className="text-green-500"
                      />
                      KYC Compliance
                    </p>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500 font-medium">
                          PAN Card
                        </span>

                        <span className="text-sm font-mono font-bold tracking-wider">
                          {investor?.pan_number || "N/A"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500 font-medium">
                          Aadhaar
                        </span>

                        <span className="text-sm font-mono font-bold tracking-wider text-gray-400">
                          {investor?.adhaar_number || "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* HOLDINGS */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <Briefcase className="text-sky-400" />
                  Asset Allocation
                </h2>

                <span className="text-xs font-bold text-gray-500 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                  {holdings?.length || 0} Active Mutual Funds
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {holdings?.length > 0 ? (
                  holdings.map((holding) => (
                    <div
                      key={holding.holding_id}
                      className="bg-[#101216] border border-white/5 p-6 rounded-lg hover:bg-[#151922] transition-all"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-sky-400">
                            <TrendingUp size={20} />
                          </div>

                          <div>
                            <h3 className="font-bold text-lg">
                              {holding.fund_name ||
                                `Fund ID: ${holding.fund_id}`}
                            </h3>

                            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mt-1">
                              Equity Portfolio
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                            Avg NAV
                          </p>

                          <p className="text-sm font-bold text-gray-300 mt-1">
                            Rs. {holding.average_purchase_nav || 0}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
                        <div className="bg-white/5 p-4 rounded-lg text-center">
                          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
                            Total Units
                          </p>

                          <p className="text-xl font-black">
                            {holding.total_units || 0}
                          </p>
                        </div>

                        <div className="bg-blue-600/10 p-4 rounded-lg text-center border border-blue-500/10">
                          <p className="text-[10px] font-bold text-sky-300 uppercase tracking-widest mb-1">
                            Current Value
                          </p>

                          <p className="text-xl font-black text-sky-400">
                            Rs. 
                            {(
                              (holding.total_units || 0) *
                              (holding.average_purchase_nav || 0)
                            ).toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center bg-[#101216] rounded-lg border border-dashed border-white/10">
                    <p className="text-gray-500 font-medium">
                      No holdings detected.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </ProtectedRoute>
  );
}

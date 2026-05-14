"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Search, Filter, Download, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await apiFetch("/dashboard");
        setTransactions(data.transactions || data.recentTransactions || []);
      } catch (error) {
        console.error("Error fetching transactions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  // Filter transactions based on search input
  const filteredTransactions = transactions.filter((t) =>
    t.fund_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#08090b] text-white">
        <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-gray-500 font-medium tracking-widest text-xs uppercase">Loading History...</p>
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
          {/* Page Title & Actions */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                Transaction History
              </h1>
              <p className="text-gray-500 mt-2 font-medium">A complete record of your investment activity</p>
            </div>
            <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all">
              <Download size={18} />
              Export CSV
            </button>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-sky-400 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search by fund name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#101216] border border-white/5 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:border-sky-400/50 focus:ring-4 focus:ring-sky-400/5 transition-all text-sm"
              />
            </div>
            <button className="flex items-center justify-center gap-2 bg-[#101216] border border-white/5 px-6 py-3.5 rounded-lg hover:bg-[#151922] transition-all text-sm font-medium text-gray-400">
              <Filter size={18} />
              Filters
            </button>
          </div>

          {/* Transactions List */}
          <div className="bg-[#101216] border border-white/5 rounded-lg overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-gray-500 text-[11px] uppercase tracking-[0.15em] border-b border-white/5 bg-white/1">
                    <th className="px-8 py-5 font-bold">Investment Detail</th>
                    <th className="px-8 py-5 font-bold text-center">Type</th>
                    <th className="px-8 py-5 font-bold">Amount</th>
                    <th className="px-8 py-5 font-bold">Units / NAV</th>
                    <th className="px-8 py-5 font-bold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredTransactions.length > 0 ? (
                    filteredTransactions.map((tx, index) => (
                      <tr key={index} className="hover:bg-white/2 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              tx.transaction_type === "BUY" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                            }`}>
                              {tx.transaction_type === "BUY" ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                            </div>
                            <div>
                              <p className="font-bold text-gray-200">{tx.fund_name}</p>
                              <p className="text-xs text-gray-500 mt-0.5">Transaction ID: TXN-{tx.transaction_id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-center">
                          <span className={`inline-flex px-3 py-1 rounded-lg text-[11px] font-black uppercase tracking-widest ${
                            tx.transaction_type === "BUY" 
                              ? "bg-green-500/10 text-green-400 border border-green-500/20" 
                              : "bg-red-500/10 text-red-400 border border-red-500/20"
                          }`}>
                            {tx.transaction_type}
                          </span>
                        </td>
                        <td className="px-8 py-6 font-bold tabular-nums">
                          Rs. {tx.transaction_amount.toLocaleString("en-IN")}
                        </td>
                        <td className="px-8 py-6">
                          <div className="text-sm">
                            <p className="text-gray-300 font-medium">{tx.units} Units</p>
                            <p className="text-gray-500 text-xs mt-1">@ Rs. {tx.nav_value} NAV</p>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-gray-400 text-sm font-medium">
                          {new Date(tx.transaction_date).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="py-24 text-center">
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                            <Search className="text-gray-600" size={32} />
                          </div>
                          <p className="text-gray-500 font-medium">No transactions found matching your search</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination Placeholder */}
          <div className="mt-8 flex items-center justify-between text-sm text-gray-500 px-4">
            <p>Showing {filteredTransactions.length} results</p>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white/5 border border-white/5 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50" disabled>Previous</button>
              <button className="px-4 py-2 bg-white/5 border border-white/5 rounded-lg hover:bg-white/10 transition-colors">Next</button>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
    </ProtectedRoute>
  );
}

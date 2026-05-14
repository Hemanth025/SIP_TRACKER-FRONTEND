"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";

export default function SIPTransactionsPage() {
  const { sip_id } = useParams();
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchTx = async () => {
      try {
        const data = await apiFetch(`/sips/${sip_id}/transactions`);
        setTransactions(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchTx();
  }, [sip_id]);

  return (
    <ProtectedRoute>
    <div className="flex min-h-screen bg-[#08090b] text-white">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <main className="p-8 lg:p-12 max-w-5xl mx-auto w-full">
          <Link href={`/sip/${sip_id}`} className="flex items-center gap-2 text-gray-500 mb-8 text-sm hover:text-white">
            <ArrowLeft size={16} /> Back to Details
          </Link>

          <h1 className="text-2xl font-bold mb-8">SIP Execution History</h1>

          <div className="bg-[#101216] border border-white/5 rounded-lg overflow-hidden shadow-2xl">
            <table className="w-full text-left">
              <thead className="bg-white/2 text-gray-500 text-[10px] uppercase tracking-widest font-bold">
                <tr>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Invested</th>
                  <th className="px-8 py-5">NAV / Units</th>
                  <th className="px-8 py-5 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {transactions.map((tx, idx) => (
                  <tr key={idx} className="hover:bg-white/1 transition-colors">
                    <td className="px-8 py-6">
                      <span className="flex items-center gap-2 text-green-400 font-bold text-xs">
                        <CheckCircle2 size={16} /> Completed
                      </span>
                    </td>
                    <td className="px-8 py-6 font-bold">Rs. {tx.transaction_amount.toLocaleString()}</td>
                    <td className="px-8 py-6">
                      <p className="text-gray-300 font-medium text-sm">{tx.units} Units</p>
                      <p className="text-gray-500 text-xs mt-1">@ Rs. {tx.nav_value}</p>
                    </td>
                    <td className="px-8 py-6 text-right text-gray-500 text-sm">
                      {new Date(tx.transaction_date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
        <Footer />
      </div>
    </div>
    </ProtectedRoute>
  );
}

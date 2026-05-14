"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  CalendarDays,
  Landmark,
  PieChart,
  Plus,
  ReceiptText,
  RefreshCw,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";

const chartColors = ["#38bdf8", "#22c55e", "#f97316", "#a855f7", "#f43f5e", "#eab308"];

const emptyDashboard = {
  totalInvestment: 0,
  currentValue: 0,
  totalReturns: 0,
  monthlySip: 0,
  activeSips: 0,
  activeFunds: 0,
  totalTransactions: 0,
  allocation: [],
  holdings: [],
  monthlyTrend: [],
  transactions: [],
  recentTransactions: [],
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const formatNumber = (value, digits = 2) =>
  Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: digits,
  });

function StatCard({ title, value, helper, icon: Icon, tone = "text-sky-300" }) {
  return (
    <div className="bg-[#101216] border border-white/5 rounded-lg p-5 hover:border-white/15 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className={`p-2.5 rounded-lg bg-white/5 ${tone}`}>
          <Icon size={20} />
        </div>
        {helper && (
          <span className="text-[11px] font-bold text-gray-400 bg-white/5 border border-white/5 px-2 py-1 rounded-lg">
            {helper}
          </span>
        )}
      </div>
      <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mt-5">{title}</p>
      <p className="text-2xl font-black mt-2 tabular-nums text-white">{value}</p>
    </div>
  );
}

function AllocationChart({ data, total }) {
  const segments = useMemo(() => {
    let cursor = 0;

    return data.map((item, index) => {
      const start = cursor;
      const end = cursor + item.percentage;
      cursor = end;
      return `${chartColors[index % chartColors.length]} ${start}% ${end}%`;
    });
  }, [data]);

  return (
    <section className="bg-[#101216] border border-white/5 rounded-lg p-6">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold">Fund Allocation</h2>
          <p className="text-sm text-gray-500 mt-1">Current value split by fund</p>
        </div>
        <PieChart className="text-sky-400" size={22} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-7 items-center">
        <div className="relative mx-auto h-52 w-52 rounded-full bg-white/5">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: data.length > 0 ? `conic-gradient(${segments.join(", ")})` : "#1f2937",
            }}
          />
          <div className="absolute inset-6 rounded-full bg-[#101216] border border-white/10 flex flex-col items-center justify-center text-center">
            <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Value</span>
            <span className="text-xl font-black mt-1">{formatCurrency(total)}</span>
          </div>
        </div>

        <div className="space-y-4">
          {data.length > 0 ? (
            data.map((item, index) => (
              <div key={item.fund_id} className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: chartColors[index % chartColors.length] }}
                    />
                    <p className="text-sm font-semibold text-gray-200 truncate">{item.fund_name}</p>
                  </div>
                  <p className="text-sm text-gray-400 tabular-nums">{item.percentage}%</p>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: chartColors[index % chartColors.length],
                    }}
                  />
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">No holdings available yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function MonthlyTrendChart({ data }) {
  const maxAmount = Math.max(...data.map((item) => item.amount), 0);

  return (
    <section className="bg-[#101216] border border-white/5 rounded-lg p-6">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold">Monthly Investment</h2>
          <p className="text-sm text-gray-500 mt-1">Last six transaction months</p>
        </div>
        <BarChart3 className="text-orange-400" size={22} />
      </div>

      <div className="h-64 flex items-end gap-3 border-b border-white/10 pb-4">
        {data.length > 0 ? (
          data.map((item, index) => {
            const height = maxAmount > 0 ? Math.max((item.amount / maxAmount) * 100, 8) : 0;

            return (
              <div key={`${item.month}-${index}`} className="flex-1 min-w-0 h-full flex flex-col justify-end gap-3">
                <div className="text-center">
                  <p className="text-xs text-gray-400 font-bold tabular-nums">{formatCurrency(item.amount)}</p>
                </div>
                <div className="h-44 flex items-end">
                  <div
                    className="w-full rounded-t-xl bg-gradient-to-t from-orange-500 to-sky-400 min-h-2"
                    style={{ height: `${height}%` }}
                    title={`${item.month}: ${formatCurrency(item.amount)}`}
                  />
                </div>
                <p className="text-[11px] text-gray-500 text-center truncate">{item.month}</p>
              </div>
            );
          })
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">
            No transaction trend available yet.
          </div>
        )}
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState(emptyDashboard);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await apiFetch("/dashboard");
        setDashboardData({
          ...emptyDashboard,
          ...data,
          totalInvestment: Number(data.totalInvestment || 0),
          currentValue: Number(data.currentValue || 0),
          totalReturns: Number(data.totalReturns || 0),
          monthlySip: Number(data.monthlySip || 0),
          activeSips: Number(data.activeSips || 0),
          activeFunds: Number(data.activeFunds || 0),
          totalTransactions: Number(data.totalTransactions || 0),
          allocation: data.allocation || [],
          holdings: data.holdings || [],
          monthlyTrend: data.monthlyTrend || [],
          transactions: data.transactions || [],
          recentTransactions: data.recentTransactions || [],
        });
      } catch (fetchError) {
        console.error(fetchError);
        setError(fetchError.message || "Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const returnPercent =
    dashboardData.totalInvestment > 0
      ? (dashboardData.totalReturns / dashboardData.totalInvestment) * 100
      : 0;

  const cards = [
    {
      title: "Total Investment",
      value: formatCurrency(dashboardData.totalInvestment),
      helper: `${dashboardData.totalTransactions} txns`,
      icon: Wallet,
      tone: "text-sky-400",
    },
    {
      title: "Current Value",
      value: formatCurrency(dashboardData.currentValue),
      helper: `${dashboardData.activeFunds} funds`,
      icon: Briefcase,
      tone: "text-violet-400",
    },
    {
      title: "Total Returns",
      value: formatCurrency(dashboardData.totalReturns),
      helper: `${returnPercent >= 0 ? "+" : ""}${returnPercent.toFixed(1)}%`,
      icon: TrendingUp,
      tone: dashboardData.totalReturns >= 0 ? "text-emerald-400" : "text-red-400",
    },
    {
      title: "Monthly SIP",
      value: formatCurrency(dashboardData.monthlySip),
      helper: `${dashboardData.activeSips} active`,
      icon: CalendarDays,
      tone: "text-orange-400",
    },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#08090b] text-white">
        <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-gray-400 animate-pulse font-medium tracking-widest">LOADING DASHBOARD...</p>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-[#08090b] text-white selection:bg-sky-500/30">
        <Sidebar />

        <div className="flex flex-col flex-1">
          <Header />

          <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <h1 className="text-4xl font-extrabold tracking-tight text-white">Portfolio Overview</h1>
                <p className="text-gray-500 mt-2 font-medium">
                  Live portfolio metrics pulled from your backend data.
                </p>
              </div>
              <button
                onClick={() => router.push("/sip/create")}
                className="bg-white text-black hover:bg-gray-200 px-5 py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
              >
                <Plus size={18} /> New Investment
              </button>
            </div>

            {error && (
              <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-300">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
              {cards.map((card) => (
                <StatCard key={card.title} {...card} />
              ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
              <AllocationChart data={dashboardData.allocation} total={dashboardData.currentValue} />
              <MonthlyTrendChart data={dashboardData.monthlyTrend} />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-6 mb-6">
              <section className="bg-[#101216] border border-white/5 rounded-lg overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">Holdings</h2>
                    <p className="text-sm text-gray-500 mt-1">Units, NAV, value, and returns by fund</p>
                  </div>
                  <Landmark className="text-violet-400" size={22} />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-gray-500 text-[11px] uppercase tracking-widest border-b border-white/5">
                        <th className="px-6 py-4 font-bold">Fund</th>
                        <th className="px-6 py-4 font-bold">Units</th>
                        <th className="px-6 py-4 font-bold">Latest NAV</th>
                        <th className="px-6 py-4 font-bold">Value</th>
                        <th className="px-6 py-4 font-bold">Returns</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {dashboardData.holdings.length > 0 ? (
                        dashboardData.holdings.map((holding) => (
                          <tr key={holding.holding_id} className="hover:bg-white/[0.03] transition-colors">
                            <td className="px-6 py-4">
                              <p className="font-semibold text-gray-200">{holding.fund_name}</p>
                              <p className="text-xs text-gray-500 mt-1">{holding.fund_type || "Mutual Fund"}</p>
                            </td>
                            <td className="px-6 py-4 text-gray-300 tabular-nums">{formatNumber(holding.total_units, 4)}</td>
                            <td className="px-6 py-4 text-gray-300 tabular-nums">{formatCurrency(holding.latest_nav)}</td>
                            <td className="px-6 py-4 text-gray-200 font-semibold tabular-nums">{formatCurrency(holding.current_value)}</td>
                            <td className={`px-6 py-4 font-semibold tabular-nums ${holding.returns >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                              {formatCurrency(holding.returns)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center py-16 text-gray-500">
                            No holdings yet. Process a SIP after adding NAV data to build holdings.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="bg-[#101216] border border-white/5 rounded-lg overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">Recent Activity</h2>
                    <p className="text-sm text-gray-500 mt-1">Latest backend transactions</p>
                  </div>
                  <button
                    onClick={() => router.push("/transactions")}
                    className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    View all
                  </button>
                </div>

                <div className="divide-y divide-white/5">
                  {dashboardData.recentTransactions.length > 0 ? (
                    dashboardData.recentTransactions.map((transaction) => (
                      <div key={transaction.transaction_id} className="p-5 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors">
                        <div className="flex items-center gap-4 min-w-0">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            transaction.transaction_type === "BUY" ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                          }`}>
                            {transaction.transaction_type === "BUY" ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-gray-200 truncate">{transaction.fund_name}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {new Date(transaction.transaction_date).toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                        </div>
                        <p className="font-bold tabular-nums">{formatCurrency(transaction.transaction_amount)}</p>
                      </div>
                    ))
                  ) : (
                    <div className="py-16 text-center text-gray-500">
                      <ReceiptText className="mx-auto mb-3 text-gray-700" size={34} />
                      <p>No transactions recorded yet.</p>
                    </div>
                  )}
                </div>
              </section>
            </div>

            <section className="bg-[#101216] border border-white/5 rounded-lg overflow-hidden">
              <div className="p-6 border-b border-white/5 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">SIP Snapshot</h2>
                  <p className="text-sm text-gray-500 mt-1">Investment rhythm from backend totals</p>
                </div>
                <RefreshCw className="text-emerald-400" size={22} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/5">
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">Active SIPs</p>
                  <p className="text-3xl font-black mt-2">{dashboardData.activeSips}</p>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">Monthly Commitment</p>
                  <p className="text-3xl font-black mt-2">{formatCurrency(dashboardData.monthlySip)}</p>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">Invested Funds</p>
                  <p className="text-3xl font-black mt-2">{dashboardData.activeFunds}</p>
                </div>
              </div>
            </section>
          </main>

          <Footer />
        </div>
      </div>
    </ProtectedRoute>
  );
}

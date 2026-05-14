"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  Save,
  IndianRupee,
  Calendar,
  Landmark,
} from "lucide-react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { apiFetch } from "@/lib/api";

export default function CreateSIPPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  // IDs are fetched automatically from backend/db
  const [ids, setIds] = useState({
    investorId: "",
  });

  const [funds, setFunds] = useState([]);

  const [formData, setFormData] = useState({
    fundId: "",
    sipAmount: "",
    sipDate: "",
    startDate: "",
    endDate: "",
  });

  // Fetch logged in user details
  useEffect(() => {
    const fetchInvestorDetails = async () => {
      try {
        const profileData = await apiFetch("/profile");
        const investor = profileData.user || profileData.investor || profileData;
        console.log(profileData);
        
        setIds({
          investorId: Number(investor.investor_id),
        });
      } catch (error) {
        console.error("Error fetching investor details:", error);
      }
    };

    fetchInvestorDetails();
  }, []);

  // Fetch Mutual Funds
  useEffect(() => {
    const fetchFunds = async () => {
      try {
        const data = await apiFetch("/funds");
        setFunds(Array.isArray(data) ? data : data.funds || []);

      } catch (error) {
        console.error("Error fetching funds:", error);
      }
    };

    fetchFunds();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.type === "number"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const payload = {
        investor_id: ids.investorId,
        fund_id: Number(formData.fundId),
        sip_amount: Number(formData.sipAmount),
        sip_date: Number(formData.sipDate),
        start_date: formData.startDate,
        end_date: formData.endDate,
        sip_status: "ACTIVE"
      };
      await apiFetch("/sips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      router.push("/sip");
    } catch (error) {
      console.error("Error creating SIP:", error);
      alert(error.message || "Error creating SIP");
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

        <main className="p-8 lg:p-12 max-w-4xl mx-auto w-full">
          <Link
            href="/sip"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-8 text-sm"
          >
            <ArrowLeft size={16} />
            Back to SIP List
          </Link>

          <h1 className="text-4xl font-bold mb-10">
            Create SIP
          </h1>

          <form
            onSubmit={handleSubmit}
            className="bg-[#101216] border border-white/10 rounded-lg p-8 space-y-8"
          >
            {/* Fund Selection */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                Select Mutual Fund
              </label>

              <div className="relative">
                <Landmark
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <select
                  name="fundId"
                  value={formData.fundId}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#08090b] border border-white/10 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:border-sky-400"
                >
                  <option value="">Select Fund</option>

                  {funds?.map((fund) => (
                    <option
                      key={fund.fund_id}
                      value={fund.fund_id}
                    >
                      {fund.fund_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* SIP Amount & SIP Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* SIP Amount */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  SIP Amount
                </label>

                <div className="relative">
                  <IndianRupee
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="number"
                    name="sipAmount"
                    value={formData.sipAmount}
                    onChange={handleChange}
                    required
                    placeholder="Enter SIP Amount"
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              {/* SIP Date */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  SIP Installment Date
                </label>

                <div className="relative">
                  <Calendar
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="number"
                    name="sipDate"
                    min="1"
                    max="31"
                    value={formData.sipDate}
                    onChange={handleChange}
                    required
                    placeholder="1 - 31"
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 pl-12 pr-4 outline-none focus:border-sky-400"
                  />
                </div>
              </div>
            </div>

            {/* Start & End Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Start Date */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  Start Date
                </label>

                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 px-4 outline-none focus:border-sky-400"
                />
              </div>

              {/* End Date */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                  End Date
                </label>

                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-3.5 px-4 outline-none focus:border-sky-400"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black font-bold py-4 rounded-lg hover:scale-[1.01] transition-all flex justify-center items-center gap-2"
            >
              {loading ? (
                "Creating SIP..."
              ) : (
                <>
                  <Save size={18} />
                  Create SIP
                </>
              )}
            </button>
          </form>
        </main>

        <Footer />
      </div>
    </div>
    </ProtectedRoute>
  );
}

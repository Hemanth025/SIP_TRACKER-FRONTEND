"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  CreditCard, 
  Lock, 
  MapPin, 
  ArrowRight 
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    first_name: "",
    last_name: "",
    phone: "",
    dob: "",
    pan_number: "",
    adhaar_number: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await apiFetch("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      setMessage("Account created successfully!");
      setTimeout(() => router.push("/login"), 1500);
    } catch (error) {
      setMessage(error.message || "Server Connection Error");
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, icon: Icon, ...props }) => (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-sky-400 transition-colors">
          <Icon size={18} />
        </div>
        <input
          {...props}
          className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder:text-gray-600 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08090b] text-white p-6">
      <div className="relative w-full max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-white">
            Join SIP Tracker
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Start your journey toward financial freedom</p>
        </div>

        <div className="bg-[#101216] border border-white/10 p-8 md:p-10 rounded-lg shadow-2xl">
          <form onSubmit={handleRegister} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField 
                label="First Name" 
                icon={User} 
                type="text" 
                name="first_name" 
                placeholder="John" 
                value={formData.first_name} 
                onChange={handleChange} 
                required 
              />
              <InputField 
                label="Last Name" 
                icon={User} 
                type="text" 
                name="last_name" 
                placeholder="Doe" 
                value={formData.last_name} 
                onChange={handleChange} 
                required 
              />
              <InputField 
                label="Email Address" 
                icon={Mail} 
                type="email" 
                name="email" 
                placeholder="john@example.com" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
              <InputField 
                label="Phone Number" 
                icon={Phone} 
                type="tel" 
                name="phone" 
                placeholder="+91 00000 00000" 
                value={formData.phone} 
                onChange={handleChange} 
                required 
              />
              <InputField 
                label="Date of Birth" 
                icon={Calendar} 
                type="date" 
                name="dob" 
                value={formData.dob} 
                onChange={handleChange} 
                required 
              />
              <InputField 
                label="Aadhaar Number" 
                icon={CreditCard} 
                type="text" 
                name="adhaar_number" 
                placeholder="12-digit number" 
                value={formData.adhaar_number} 
                onChange={handleChange} 
                required 
              />
              <InputField 
                label="PAN Number" 
                icon={CreditCard} 
                type="text" 
                name="pan_number" 
                placeholder="ABCDE1234F" 
                value={formData.pan_number} 
                onChange={handleChange} 
                required 
              />
              <InputField 
                label="Password" 
                icon={Lock} 
                type="password" 
                name="password" 
                placeholder="••••••••" 
                value={formData.password} 
                onChange={handleChange} 
                required 
              />
            </div>

            {/* Full Width Address Area */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">
                Residential Address
              </label>
              <div className="relative group">
                <div className="absolute left-4 top-4 text-gray-500 group-focus-within:text-sky-400 transition-colors">
                  <MapPin size={18} />
                </div>
                <textarea
                  name="address"
                  placeholder="Street, City, State, Zip Code"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder:text-gray-600 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10 resize-none"
                />
              </div>
            </div>

            {message && (
              <div className={`text-center py-3 px-4 rounded-lg text-sm font-medium border ${
                message.toLowerCase().includes("success") 
                  ? "bg-green-500/10 border-green-500/20 text-green-400" 
                  : "bg-red-500/10 border-red-500/20 text-red-400"
              }`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full relative group bg-white text-black font-bold py-4 rounded-lg transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 shadow-xl"
            >
              <span className="flex items-center justify-center gap-2">
                {loading ? "Processing..." : "Create Account"}
                {!loading && <ArrowRight size={18} />}
              </span>
            </button>
          </form>

          <p className="text-center text-gray-500 mt-8 text-sm font-medium">
            Already have an account?{" "}
            <button
              onClick={() => router.push("/login")}
              className="text-white hover:text-sky-300 underline underline-offset-4 transition-colors"
            >
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

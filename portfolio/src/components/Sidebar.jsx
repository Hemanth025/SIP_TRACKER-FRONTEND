"use client";
import { useRouter, usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Briefcase, 
  RefreshCcw, 
  TrendingUp, 
  History, 
  LogOut,
  Users
} from "lucide-react";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    { id: 1, title: "Dashboard", route: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { id: 2, title: "Portfolio", route: "/portfolio", icon: <Briefcase size={20} /> },
    { id: 3, title: "SIPs", route: "/sip", icon: <RefreshCcw size={20} /> },
    { id: 4, title: "Funds", route: "/funds", icon: <TrendingUp size={20} /> },
    { id: 5, title: "Investors", route: "/investors", icon: <Users size={20} /> },
    { id: 6, title: "Transactions", route: "/transactions", icon: <History size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <>
    <aside className="hidden lg:flex w-72 bg-[#08090b]/95 border-r border-white/10 min-h-screen p-5 flex-col justify-between sticky top-0">
      <div>
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-10 h-10 bg-white text-black rounded-lg flex items-center justify-center">
            <TrendingUp size={23} />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-white">SIP Tracker</h1>
            <p className="text-[11px] text-gray-500 font-semibold uppercase tracking-widest">Portfolio desk</p>
          </div>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`);
            return (
              <button
                key={item.id}
                onClick={() => router.push(item.route)}
                className={`w-full group flex items-center gap-3 px-3 py-3 rounded-lg transition-colors relative ${
                  isActive
                    ? "bg-white text-black"
                    : "text-gray-400 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 w-1 h-5 bg-emerald-500 rounded-r-full" />
                )}
                
                <span className={`${isActive ? "text-black" : "group-hover:text-white transition-colors"}`}>
                  {item.icon}
                </span>
                
                <span className="font-bold text-sm">
                  {item.title}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-5 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-colors group"
        >
          <LogOut size={20} />
          <span className="font-bold text-sm">Sign Out</span>
        </button>
      </div>
    </aside>

    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#08090b]/95 backdrop-blur-xl border-t border-white/10 px-2 py-2">
      <div className="grid grid-cols-6 gap-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`);
          return (
            <button
              key={item.id}
              onClick={() => router.push(item.route)}
              className={`flex flex-col items-center justify-center gap-1 rounded-lg py-2 text-[10px] font-bold transition-colors ${
                isActive ? "bg-white text-black" : "text-gray-400 hover:text-white"
              }`}
              type="button"
            >
              {item.icon}
              <span className="truncate max-w-full">{item.title}</span>
            </button>
          );
        })}
      </div>
    </nav>
    </>
  );
}

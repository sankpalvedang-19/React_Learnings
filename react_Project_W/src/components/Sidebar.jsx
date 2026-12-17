
import {
  LayoutDashboard,
  ArrowLeftRight,
  ChartNoAxesCombined,
  Wallet,
  CircleHelp,
  LogOut,
} from "lucide-react";

const navigationItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    title: "Transactions",
    icon: ArrowLeftRight,
    path: "/transactions",
  },
  {
    title: "Analytics",
    icon: ChartNoAxesCombined,
    path: "/analytics",
  },
  {
    title: "Budgets",
    icon: Wallet,
    path: "/budgets",
  },
];

function Sidebar() {
  return (
    <aside className="flex min-h-screen w-[260px] shrink-0 flex-col bg-gray-900 px-[18px] py-7 text-white">

      {/* Brand */}
      <div className="mb-12 flex items-center gap-3 px-2">
        <div className="flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-blue-600">
          <Wallet size={23} />
        </div>
        <h2 className="text-[21px] font-bold tracking-tight">
          ExpenseFlow
        </h2>
      </div>

      {/* Navigation */}
      <nav>
        <p className="mb-4 pl-3 text-[11px] font-bold tracking-[1.2px] text-gray-500">
          MENU
        </p>

        <ul className="space-y-1.5">
          {navigationItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <li key={item.path}>
                <a
                  href={item.path}
                  className={`flex items-center gap-3.5 rounded-lg px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                    index === 0
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="mt-auto">

        <a
          href="#help"
          className="mb-1 flex items-center gap-3.5 rounded-lg px-3.5 py-3 text-sm font-medium text-gray-400 transition hover:bg-gray-800 hover:text-white"
        >
          <CircleHelp size={20} />
          <span>Help & Support</span>
        </a>

        <a
          href="#logout"
          className="flex items-center gap-3.5 rounded-lg px-3.5 py-3 text-sm font-medium text-gray-400 transition hover:bg-gray-800 hover:text-white"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </a>

        {/* Profile */}
        <div className="mt-5 flex items-center gap-3 border-t border-gray-700 px-2 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-700 font-bold">
            V
          </div>

          <div>
            <h4 className="text-[13px] font-semibold">Vedang</h4>
            <p className="text-[11px] text-gray-400">
              Personal Account
            </p>
          </div>
        </div>

      </div>
    </aside>
  );
}

export default Sidebar;

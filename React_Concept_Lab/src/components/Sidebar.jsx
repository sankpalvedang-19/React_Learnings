
import {
  LayoutDashboard,
  Users,
  ListTodo,
  BookOpen,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Students",
    icon: Users,
  },
  {
    title: "Tasks",
    icon: ListTodo,
  },
];

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="flex min-h-screen w-64 flex-col bg-gray-900 px-5 py-7 text-white">
      <div className="mb-12 flex items-center gap-3">
        <div className="rounded-xl bg-blue-600 p-2.5">
          <BookOpen size={23} />
        </div>

        <h1 className="text-xl font-bold">
          React Concept Lab
        </h1>
      </div>

      <p className="mb-4 text-xs font-semibold tracking-widest text-gray-500">
        MENU
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => (
  <button
    key={item.name}
    onClick={() => setActivePage(item.title)}
    className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left ${
      activePage === item.name
        ? "bg-indigo-600 text-white"
        : "text-gray-300 hover:bg-gray-800"
    }`}
  >
    <item.icon size={20} />
    <span>{item.title}</span>
  </button>
))}
      </nav>

      <div className="mt-auto border-t border-gray-700 pt-5">
        <p className="text-sm font-semibold">React Learner</p>
        <p className="mt-1 text-xs text-gray-400">
          Practice Workspace
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;

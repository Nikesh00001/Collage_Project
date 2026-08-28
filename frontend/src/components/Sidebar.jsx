import { useNavigate } from "react-router";
import {
  Plus,
  GraduationCap,
  FileText,
  Wallet,
  Building2,
  MapPin,
  MessageCircle,
  Sparkles,
  LogIn,
  UserPlus,
} from "lucide-react";
import { Show, UserButton } from "@clerk/react";

function Sidebar() {
  const navigate = useNavigate();

  const previousQuestions = [
    "B.Tech CSE fees",
    "Admission requirements",
    "Scholarships at ADTU",
    "CSE department",
  ];

  return (
    <aside className="w-72 min-h-screen bg-[#11161d] border-r border-[#30363d] flex flex-col">
      <div className="px-5 py-5 border-b border-[#30363d]">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Sparkles size={21} />
          </div>

          <div className="text-left">
            <h1 className="font-semibold text-lg">ADTU Assist</h1>
            <p className="text-xs text-gray-500">
              University Counselling
            </p>
          </div>
        </button>
      </div>

      <div className="p-4">
        <button
          onClick={() => navigate("/")}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#21262d] border border-[#30363d] hover:bg-[#30363d] transition"
        >
          <Plus size={18} />
          <span>New Question</span>
        </button>
      </div>

      <div className="px-4">
        <p className="text-xs uppercase tracking-wider text-gray-500 px-2 mb-2">
          Explore ADTU
        </p>

        <SidebarItem
          icon={<GraduationCap size={17} />}
          text="Courses & Programs"
        />

        <SidebarItem
          icon={<FileText size={17} />}
          text="Admissions"
        />

        <SidebarItem
          icon={<Wallet size={17} />}
          text="Fees & Scholarships"
        />

        <SidebarItem
          icon={<Building2 size={17} />}
          text="Departments"
        />

        <SidebarItem
          icon={<MapPin size={17} />}
          text="Campus Information"
        />
      </div>

      <div className="mt-7 px-4 flex-1 overflow-y-auto">
        <p className="text-xs uppercase tracking-wider text-gray-500 px-2 mb-2">
          Recent Questions
        </p>

        <div className="space-y-1">
          {previousQuestions.map((question, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-2 text-left px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-[#21262d] transition truncate"
            >
              <MessageCircle size={15} className="shrink-0" />
              <span className="truncate">{question}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#30363d] p-4">
        <Show when="signed-in">
          <div className="flex items-center gap-3">
            <UserButton />

            <div className="min-w-0">
              <p className="text-sm font-medium truncate">
                My Account
              </p>

              <p className="text-xs text-gray-500">
                ADTU Student
              </p>
            </div>
          </div>
        </Show>

        <Show when="signed-out">
          <div className="space-y-2">
            <p className="text-sm text-gray-400 px-1 mb-3">
              Sign in to save your questions
            </p>

            <button
              onClick={() => navigate("/sign-in")}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 transition font-medium"
            >
              <LogIn size={17} />
              Sign In
            </button>

            <button
              onClick={() => navigate("/sign-up")}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[#30363d] hover:bg-[#21262d] transition"
            >
              <UserPlus size={17} />
              Create Account
            </button>
          </div>
        </Show>
      </div>
    </aside>
  );
}

function SidebarItem({ icon, text }) {
  return (
    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-[#21262d] transition">
      {icon}
      <span>{text}</span>
    </button>
  );
}

export default Sidebar;
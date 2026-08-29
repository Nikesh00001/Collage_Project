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
  X,
} from "lucide-react";
import { Show, UserButton } from "@clerk/react";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  const previousQuestions = [
    "B.Tech CSE fees",
    "Admission requirements",
    "Scholarships at ADTU",
    "CSE department",
  ];

  const closeSidebarOnMobile = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  const goHome = () => {
    navigate("/");
    closeSidebarOnMobile();
  };

  return (
    <>
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 top-16 z-30 bg-black/60 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        className={`
          fixed top-16 bottom-0 left-0 z-40
          w-[280px]
          bg-[#11161d]
          border-r border-[#30363d]
          flex flex-col
          transition-transform duration-300 ease-in-out
          lg:static lg:z-auto lg:h-[calc(100vh-4rem)]
          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full lg:-ml-[280px]"
          }
        `}
      >
        <div className="flex h-full min-h-0 w-full flex-col">
          <div className="flex items-center justify-between border-b border-[#30363d] px-5 py-5">
            <button
              onClick={goHome}
              className="flex min-w-0 items-center gap-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
                <Sparkles size={21} />
              </div>

              <div className="min-w-0 text-left">
                <h1 className="truncate text-lg font-semibold text-white">
                  ADTU Assist
                </h1>

                <p className="truncate text-xs text-gray-500">
                  University Counselling
                </p>
              </div>
            </button>

            <button
              onClick={() => setSidebarOpen(false)}
              className="ml-2 rounded-lg p-2 text-gray-500 transition hover:bg-[#21262d] hover:text-white lg:hidden"
              aria-label="Close sidebar"
            >
              <X size={19} />
            </button>
          </div>

          <div className="p-4">
            <button
              onClick={goHome}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#30363d] bg-[#21262d] px-4 py-3 text-gray-200 transition hover:border-[#414a55] hover:bg-[#30363d]"
            >
              <Plus size={18} />
              <span>New Question</span>
            </button>
          </div>

          <div className="px-4">
            <p className="mb-2 px-2 text-xs uppercase tracking-wider text-gray-500">
              Explore ADTU
            </p>

            <SidebarItem
              icon={<GraduationCap size={17} />}
              text="Courses & Programs"
              onClick={closeSidebarOnMobile}
            />

            <SidebarItem
              icon={<FileText size={17} />}
              text="Admissions"
              onClick={closeSidebarOnMobile}
            />

            <SidebarItem
              icon={<Wallet size={17} />}
              text="Fees & Scholarships"
              onClick={closeSidebarOnMobile}
            />

            <SidebarItem
              icon={<Building2 size={17} />}
              text="Departments"
              onClick={closeSidebarOnMobile}
            />

            <SidebarItem
              icon={<MapPin size={17} />}
              text="Campus Information"
              onClick={closeSidebarOnMobile}
            />
          </div>

          <div className="mt-6 min-h-0 flex-1 overflow-y-auto px-4">
            <p className="mb-2 px-2 text-xs uppercase tracking-wider text-gray-500">
              Recent Questions
            </p>

            <div className="space-y-1">
              {previousQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={closeSidebarOnMobile}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-gray-400 transition hover:bg-[#21262d] hover:text-white"
                >
                  <MessageCircle
                    size={15}
                    className="shrink-0"
                  />

                  <span className="truncate">
                    {question}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#30363d] p-4">
            <Show when="signed-in">
              <div className="flex items-center gap-3">
                <UserButton />

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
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
                <p className="mb-3 px-1 text-sm text-gray-400">
                  Sign in to save your questions
                </p>

                <button
                  onClick={() => navigate("/sign-in")}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 font-medium text-white transition hover:bg-blue-500"
                >
                  <LogIn size={17} />
                  Sign In
                </button>

                <button
                  onClick={() => navigate("/sign-up")}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#30363d] py-2.5 text-gray-200 transition hover:bg-[#21262d]"
                >
                  <UserPlus size={17} />
                  Create Account
                </button>
              </div>
            </Show>
          </div>
        </div>
      </aside>
    </>
  );
}

function SidebarItem({ icon, text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-400 transition hover:bg-[#21262d] hover:text-white"
    >
      {icon}
      <span>{text}</span>
    </button>
  );
}

export default Sidebar;
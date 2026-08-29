import { useState } from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(
    window.innerWidth >= 1024
  );

  return (
    <div className="min-h-screen bg-[#0d1117] text-white overflow-x-hidden">
      <Navbar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="relative flex">
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 top-16 z-30 bg-black/60 lg:hidden"
          />
        )}

        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
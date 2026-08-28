import { Menu, X } from "lucide-react";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  return (
    <nav className="h-16 bg-gray-950 border-b border-gray-800 flex items-center px-4">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition"
      >
        {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <div className="ml-4">
        <h1 className="text-white font-semibold text-lg">
          ADTU Counselling
        </h1>
        <p className="text-xs text-gray-500">
          Your University Guide
        </p>
      </div>
    </nav>
  );
}

export default Navbar;
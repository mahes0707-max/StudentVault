import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "../components/common/Footer.jsx";
import Navbar from "../components/Home/Navbar";


export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#1E1B4B] text-white">
     <Navbar />

      {/* Page content - changes based on route */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <Outlet />
      </main>

      {/* Footer - always visible */}
      <Footer />
    </div>
  );
}
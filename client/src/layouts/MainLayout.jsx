import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";



export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#1E1B4B] text-white">
      {/* Navbar - always visible */}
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
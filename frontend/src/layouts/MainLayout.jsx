import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import AIChatbot from '../components/AIChatbot';

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  
  // Example exception for a full-bleed page if needed
  const isCodingPage = location.pathname === '/coding';

  if (isCodingPage) {
    return (
      <div className="h-screen w-screen overflow-hidden bg-[#F8FAFC] text-slate-800 flex flex-col font-sans relative">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <Outlet />
        <AIChatbot />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F8FAFC] relative">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Header */}
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        {/* Scrollable Content Container */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          {/* Centered content with 1600px max width */}
          <div className="max-w-[1600px] w-full mx-auto p-4 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
      <AIChatbot />
    </div>
  );
}

import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { Sidebar } from './Sidebar';
import { MobileNavbar } from './MobileNavbar';
import { useAuth } from '../contexts/AuthContext';

export const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-all duration-300">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md 
                        border-b border-gray-200/50 dark:border-gray-700/50 
                        px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 
                     transition-all duration-200"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Logo size="sm" />
        </div>
        
        <div className="flex items-center space-x-3">
          <ThemeToggle />
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-3 py-2 rounded-lg 
                     bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 
                     hover:bg-red-100 dark:hover:bg-red-900/50 transition-all duration-300
                     border border-red-200 dark:border-red-700"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:block text-sm">Logout</span>
          </button>
        </div>
      </header>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setSidebarOpen(false)}>
          <div className="fixed left-0 top-16 bottom-16 w-64 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md">
            <Sidebar isOpen={true} toggleSidebar={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={`transition-all duration-300 pt-16 pb-20 lg:pb-4 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <main className="p-4 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNavbar />
    </div>
  );
};
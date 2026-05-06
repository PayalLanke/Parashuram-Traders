import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-color)]">
      <div className="no-print h-full flex flex-col z-50">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-[var(--color-primary)]/10 to-transparent pointer-events-none -z-10"></div>
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none -z-10"></div>
        
        <div className="no-print">
          <TopNavbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        </div>
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 pt-0 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

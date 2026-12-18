import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import type { PageId, UserMode } from '../types';

interface DashboardLayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  siteName: string;
  onChangeSiteName: (siteName: string) => void;
  onSwitchMode: (mode: UserMode) => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  activePage,
  onNavigate,
  siteName,
  onChangeSiteName,
  onSwitchMode,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F5F7F8] text-[#263238]">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          activePage={activePage}
          siteName={siteName}
          onChangeSiteName={onChangeSiteName}
          onSwitchMode={onSwitchMode}
          onOpenMobileMenu={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-4 lg:p-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
};


import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import { cn } from '@/lib/utils';

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';

import { AdminSidebar } from '@/components/layout/admin/AdminSidebar';
import { AdminHeader } from '@/components/layout/admin/AdminHeader';

export const AdminLayout = () => {

  const [collapsed, setCollapsed] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


  return (
    <div className="flex min-h-dvh bg-background">


      {/* Desktop sidebar */}
      <aside
        className={cn(
          'sticky top-0 hidden h-dvh shrink-0',
          'border-r border-sidebar-border bg-sidebar',
          'transition-[width] duration-300 ease-in-out',
          'motion-reduce:transition-none lg:block',

          collapsed ? 'w-20' : 'w-64'
        )}
      >

        <AdminSidebar collapsed={collapsed} />

      </aside>


      {/* Mobile sidebar */}
      <Sheet
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
      >

        <SheetContent
          side="left"
          className="w-72 gap-0 p-0"
        >

          <SheetTitle className="sr-only">
            Admin navigation
          </SheetTitle>

          <SheetDescription className="sr-only">
            Navigate between admin workspace pages.
          </SheetDescription>

          <AdminSidebar
            onNavigate={() => setMobileMenuOpen(false)}
          />

        </SheetContent>

      </Sheet>


      {/* Main workspace */}
      <div className="flex min-w-0 flex-1 flex-col">

        <AdminHeader
          collapsed={collapsed}

          onToggleSidebar={() =>
            setCollapsed((previous) => !previous)
          }

          onOpenMobileMenu={() =>
            setMobileMenuOpen(true)
          }
        />


        {/* Dynamic admin page */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">

          <div className="mx-auto w-full max-w-[1600px]">

            <Outlet />

          </div>

        </main>

      </div>

    </div>
  );
};

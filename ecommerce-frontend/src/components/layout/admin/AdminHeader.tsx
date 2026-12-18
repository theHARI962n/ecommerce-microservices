
import { useLocation } from 'react-router-dom';

import {
  PanelLeft,
  ChevronRight,
  Menu,
} from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Separator } from '@/components/ui/separator';

import { adminNavigation } from './adminNavigation';

interface AdminHeaderProps {
  onToggleSidebar: () => void;
  onOpenMobileMenu: () => void;
  collapsed: boolean;
}

export const AdminHeader = ({
  onToggleSidebar,
  onOpenMobileMenu,
  collapsed,
}: AdminHeaderProps) => {

  const { pathname } = useLocation();

  const currentPage = adminNavigation.find((item) => {

    if (item.end) {
      return pathname === item.path;
    }

    return (
      pathname === item.path ||
      pathname.startsWith(`${item.path}/`)
    );

  })?.label ?? 'Workspace';


  return (
    <header className="sticky top-0 z-30 flex h-16
                       shrink-0 items-center justify-between
                       border-b border-border bg-card
                       px-4 sm:px-6">

      {/* Left section */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Desktop sidebar toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="hidden lg:inline-flex"
          onClick={onToggleSidebar}
          aria-label={collapsed
            ? 'Expand sidebar'
            : 'Collapse sidebar'}
          aria-expanded={!collapsed}
        >
          <PanelLeft className="size-5" />
        </Button>

        {/* Mobile sidebar toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu className="size-5" />
        </Button>

        <Separator
          orientation="vertical"
          className="h-6"
        />

        {/* Current page */}
        <div className="flex min-w-0 items-center
                        gap-2 text-sm">

          <span className="hidden text-muted-foreground
                           sm:inline">
            Admin
          </span>

          <ChevronRight
            className="hidden size-4 shrink-0
                       text-muted-foreground sm:block"
          />

          <span className="truncate font-medium">
            {currentPage}
          </span>

        </div>

      </div>


      {/* Right section */}
      <div className="flex items-center gap-3">

        <div className="hidden text-right sm:block">

          <p className="text-sm font-medium">
            Admin
          </p>

          <p className="text-xs text-muted-foreground">
            Administrator
          </p>

        </div>

        <div className="flex size-9 shrink-0 items-center
                        justify-center rounded-full
                        border border-border bg-muted
                        text-sm font-semibold">
          A
        </div>

      </div>

    </header>
  );
};

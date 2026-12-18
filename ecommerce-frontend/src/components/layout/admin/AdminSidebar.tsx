
import { Link, NavLink } from 'react-router-dom';

import {
  ShoppingBag,
  ExternalLink,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { adminNavigation } from './adminNavigation';

interface AdminSidebarProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export const AdminSidebar = ({
  collapsed = false,
  onNavigate,
}: AdminSidebarProps) => {

  return (
    <div className="flex h-full min-h-0 flex-col bg-sidebar">

      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center
                      border-b border-sidebar-border px-4">

        <Link
          to="/admin"
          onClick={onNavigate}
          className={cn(
            'flex w-full items-center gap-3',
            collapsed && 'justify-center'
          )}
        >
          <div className="flex size-9 shrink-0 items-center
                          justify-center rounded-lg
                          bg-sidebar-primary
                          text-sidebar-primary-foreground">

            <ShoppingBag
              className="size-5"
              strokeWidth={1.5}
            />

          </div>

          {!collapsed && (
            <div className="min-w-0">

              <p className="truncate text-lg font-semibold
                            tracking-tight">
                AstraStore.
              </p>

              <p className="text-[11px] text-muted-foreground">
                Admin workspace
              </p>

            </div>
          )}

        </Link>

      </div>


      {/* Navigation */}
      <nav
        aria-label="Admin navigation"
        className="flex-1 overflow-y-auto px-3 py-6"
      >

        {!collapsed && (
          <p className="mb-3 px-3 text-[11px] font-medium
                        uppercase tracking-widest
                        text-muted-foreground">
            Workspace
          </p>
        )}

        <div className="space-y-1">

          {adminNavigation.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onNavigate}
                title={collapsed ? item.label : undefined}
                aria-label={item.label}

                className={({ isActive }) =>
                  cn(
                    'flex h-11 items-center gap-3 rounded-lg',
                    'px-3 text-sm font-medium transition-colors',

                    collapsed && 'justify-center px-0',

                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  )
                }
              >

                <Icon
                  className="size-5 shrink-0"
                  strokeWidth={1.7}
                />

                {!collapsed && (
                  <span>{item.label}</span>
                )}

              </NavLink>
            );
          })}

        </div>

      </nav>


      {/* Bottom section */}
      <div className="shrink-0 border-t
                      border-sidebar-border p-3">

        <Link
          to="/"
          onClick={onNavigate}
          title={collapsed ? 'View store' : undefined}
          aria-label="View store"

          className={cn(
            'flex h-11 items-center gap-3 rounded-lg',
            'px-3 text-sm text-muted-foreground',
            'transition-colors hover:bg-sidebar-accent',
            'hover:text-sidebar-accent-foreground',

            collapsed && 'justify-center px-0'
          )}
        >

          <ExternalLink
            className="size-5 shrink-0"
            strokeWidth={1.7}
          />

          {!collapsed && <span>View store</span>}

        </Link>

        <div className="my-3 border-t border-sidebar-border" />

        <div
          className={cn(
            'flex items-center gap-3 px-2 py-2',
            collapsed && 'justify-center px-0'
          )}
        >

          <div className="flex size-9 shrink-0 items-center
                          justify-center rounded-full
                          bg-muted text-sm font-semibold">
            A
          </div>

          {!collapsed && (
            <div className="min-w-0">

              <p className="truncate text-sm font-medium">
                Admin
              </p>

              <p className="text-xs text-muted-foreground">
                Administrator
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};


import { Outlet, Link } from 'react-router-dom';

export const CustomerLayout = () => {
  return (
    <section className="flex min-h-[65dvh] flex-col
                    items-center justify-center
                    px-6 py-16">

      {/* Header */}
      <header className="sticky top-0 z-50 border-b
                         border-border bg-card">

        <div className="mx-auto flex h-16 max-w-7xl
                        items-center justify-between px-4
                        sm:px-6 lg:px-8">

          <Link
            to="/"
            className="text-xl font-bold tracking-tight"
          >
            AstraStore.
          </Link>

          <span className="text-sm text-muted-foreground">
            Customer Storefront
          </span>

        </div>

      </header>

      {/* Dynamic page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">

        <div className="mx-auto flex max-w-7xl
                        flex-col items-center justify-between
                        gap-4 px-4 py-6 sm:flex-row
                        sm:px-6 lg:px-8">

          <Link
            to="/"
            className="font-semibold tracking-tight"
          >
            AstraStore.
          </Link>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} AstraStore.
            All rights reserved.
          </p>

        </div>

      </footer>

    </section>
  );
};

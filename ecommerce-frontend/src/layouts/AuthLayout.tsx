
import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';

export const AuthLayout = () => {
  return (
    <div className="grid min-h-dvh bg-background lg:grid-cols-2">

      {/* LEFT SIDE — Brand panel */}
      <aside className="relative hidden flex-col
                        justify-between overflow-hidden
                        bg-primary p-12
                        text-primary-foreground
                        lg:flex xl:p-16">

        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
                     overflow-hidden"
        >
          <div className="absolute -right-32 -top-32
                          size-[500px] rounded-full
                          border border-white/10"
          />

          <div className="absolute -right-16 -top-16
                          size-[500px] rounded-full
                          border border-white/10"
          />

          <div className="absolute right-0 top-0
                          size-[500px] rounded-full
                          border border-white/10"
          />

          <div className="absolute -bottom-48 -left-48
                          size-[600px] rounded-full
                          bg-white/[0.03] blur-3xl"
          />
        </div>

        {/* Brand logo */}
        <Link
          to="/"
          className="relative z-10 inline-flex w-fit
                     items-center gap-3"
        >
          <ShoppingBag
            className="size-7"
            strokeWidth={1.5}
          />

          <span className="text-2xl font-semibold tracking-tight">
            AstraStore.
          </span>
        </Link>

        {/* Brand message */}
        <div className="relative z-10 max-w-lg">

          <p className="mb-6 text-xs font-medium uppercase
                        tracking-[0.2em] text-white/60">
            The AstraStore Experience
          </p>

          <h2 className="text-5xl font-medium
                         leading-[1.1] tracking-tight
                         xl:text-6xl">
            Good things
            <br />
            begin here.
          </h2>

          <p className="mt-6 max-w-sm text-base
                        leading-relaxed text-white/60">
            Discover thoughtfully selected products
            that elevate your everyday life.
          </p>

        </div>

        {/* Brand footer */}
        <p className="relative z-10 text-xs text-white/50">
          © {new Date().getFullYear()} AstraStore.
          All rights reserved.
        </p>

      </aside>


      {/* RIGHT SIDE — Authentication content */}
      <main className="relative flex min-h-dvh flex-col
                       px-6 py-8 sm:px-12">

        {/* Back to store */}
        <Link
          to="/"
          className="inline-flex w-fit items-center gap-2
                     text-sm text-muted-foreground
                     transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to store
        </Link>

        {/* Form container */}
        <div className="flex flex-1 items-center
                        justify-center py-12">

          <div className="w-full max-w-md">

            {/* Mobile-only branding */}
            <Link
              to="/"
              className="mb-10 inline-flex items-center
                         gap-2 lg:hidden"
            >
              <ShoppingBag
                className="size-6"
                strokeWidth={1.5}
              />

              <span className="text-xl font-semibold tracking-tight">
                AstraStore.
              </span>
            </Link>

            {/* Login or Register page */}
            <Outlet />

          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          A better way to shop.
        </p>

      </main>

    </div>
  );
};

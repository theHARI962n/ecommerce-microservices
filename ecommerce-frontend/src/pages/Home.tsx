
export const Home = () => {
  return (
    <main className="flex min-h-dvh flex-col items-center
                     justify-center bg-background px-6">

      <div className="max-w-2xl text-center">

        <p className="mb-4 text-xs font-medium uppercase
                      tracking-widest text-muted">
          Welcome to AstraStore
        </p>

        <h1 className="text-4xl font-semibold tracking-tight
                       text-foreground md:text-6xl">
          Discover something extraordinary.
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base
                      leading-relaxed text-secondary">
          Thoughtfully selected products.
          Designed to elevate your everyday life.
        </p>

        <button className="mt-8 rounded-lg bg-primary
                           px-8 py-3.5 text-sm font-medium
                           text-white transition-colors
                           hover:bg-primary-hover">
          Explore Collection
        </button>

      </div>

    </main>
  );
};

import { Suspense } from "react";
import ExtensionCard from "@/components/ExtensionCard";
import FilterTabs from "@/components/FilterTabs";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import data from "@/data/extensions.json";

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  return (
    <div className="container my-5 flex flex-col items-center justify-center lg:my-10">
      <header className="w-full">
        <section className="mb-5 flex items-center justify-between rounded-2xl border border-subtle bg-surface p-5 lg:mb-20">
          <Logo />
          <ThemeToggle />
        </section>
        <section className="flex flex-col items-center justify-center gap-5 lg:flex-row lg:justify-between">
          <h1 className="text-4xl font-bold">Extensions List</h1>
          <Suspense
            fallback={
              <div className="flex gap-5">
                <div className="h-9 w-16 rounded-full bg-surface" />
                <div className="h-9 w-20 rounded-full bg-surface" />
                <div className="h-9 w-24 rounded-full bg-surface" />
              </div>
            }
          >
            <FilterTabs />
          </Suspense>
        </section>
      </header>

      {/* Pass searchParams promise into a child inside Suspense */}
      <Suspense
        fallback={
          <div className="mt-10 min-h-screen">Loading extensions...</div>
        }
      >
        <ExtensionsGrid searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ExtensionsGrid({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  const filteredExtensions = data.filter((extension) => {
    if (status === "active") return extension.isActive;
    if (status === "inactive") return !extension.isActive;
    return true;
  });

  return (
    <main className="mt-10 grid min-h-screen auto-rows-[minmax(200px,auto)] gap-4 lg:grid-cols-3 lg:gap-2.5">
      {filteredExtensions.map((extension) => (
        <ExtensionCard key={extension.id} extension={extension} />
      ))}
    </main>
  );
}

import ExtensionCard from "@/components/ExtensionCard";
import FilterTabs from "@/components/FilterTabs";
import ThemeToggle from "@/components/ThemeToggle";
import data from "@/data/extensions.json";
import Image from "next/image";

export default function Home() {
  return (
    <div className="container flex flex-col my-5 lg:my-10 justify-center items-center">
      <header className="w-full">
        <section className="flex justify-between items-center border mb-5 lg:mb-20 p-5 rounded-2xl border-amber-200">
          <Image
            src="/images/logo.svg"
            alt="Extensions Manager logo"
            width={179}
            height={41}
          />
          <ThemeToggle />
        </section>
        <section className="flex flex-col gap-5 lg:flex-row justify-center lg:justify-between items-center">
          <h1 className="text-2xl font-bold">Extensions List</h1>
          <FilterTabs />
        </section>
      </header>
      <main className="grid lg:grid-cols-3 gap-4 lg:gap-2.5 mt-10 min-h-screen auto-rows-[minmax(200px,auto)]">
        {data.map((extension) => (
          <ExtensionCard key={extension.id} extension={extension} />
        ))}
      </main>
    </div>
  );
}

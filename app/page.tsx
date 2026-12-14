import ExtensionCard from "@/components/ExtensionCard";
import FilterTabs from "@/components/FilterTabs";
import ThemeToggle from "@/components/ThemeToggle";
import data from "@/data/extensions.json";
import Image from "next/image";

export default function Home() {
  return (
    <div className="container flex flex-col justify-center items-center">
      <header className="w-full">
        <section className="flex justify-between items-center border mt-10 mb-20 p-5 rounded-2xl border-amber-200">
          <Image
            src="/images/logo.svg"
            alt="Extensions Manager logo"
            width={179}
            height={41}
          />
          <ThemeToggle />
        </section>
        <section className="flex justify-between items-center">
          <h1>Extensions List</h1>
          <FilterTabs />
        </section>
      </header>
      <main className="grid grid-cols-3 gap-2.5 my-10 ">
        {data.map((extension) => (
          <ExtensionCard key={extension.id} extension={extension} />
        ))}
      </main>
    </div>
  );
}

import ExtensionCard from "@/components/ExtensionCard";
import ThemeToggle from "@/components/ThemeToggle";
import data from "@/data/extensions.json";
import Image from "next/image";

export default function Home() {
  return (
    <div className="container flex flex-col justify-center items-center">
      <header className="">
        <section>
          <Image
            src="/images/logo.svg"
            alt="Extensions Manager logo"
            width={179}
            height={41}
          />
          <ThemeToggle />
        </section>
        <section>Extensions List All Active Inactive</section>
      </header>
      <main className="grid grid-cols-3 gap-2.5">
        {data.map((extension) => (
          <ExtensionCard key={extension.id} extension={extension} />
        ))}
      </main>
    </div>
  );
}

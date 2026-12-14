import ExtensionCard from "@/components/ExtensionCard";
import data from "@/data/extensions.json";

export default function Home() {
  return (
    <main className="grid grid-cols-3 gap-2.5">
      {data.map((extension) => (
        <ExtensionCard key={extension.id} extension={extension} />
      ))}
    </main>
  );
}

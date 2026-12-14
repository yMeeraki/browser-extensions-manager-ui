interface Extension {
  id: number;
  logo: string;
  name: string;
  description: string;
  isActive: boolean;
}

interface ExtensionCardProps {
  extension: Extension;
}

export default function ExtensionCard({ extension }: ExtensionCardProps) {
  return (
    <section className="flex flex-col max-w-sm gap-y-10 rounded-2xl border border-amber-300 p-3 m-0">
      <div className="flex gap-5">
        <div>
          <img src={extension.logo} alt={extension.name} />
        </div>
        <div>
          <h3>{extension.name}</h3>
          <p>{extension.description}</p>
        </div>
      </div>
      <div className="flex justify-between">
        <button>Remove</button>
        <button>Toggle</button>
      </div>
    </section>
  );
}

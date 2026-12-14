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
    <section className="bg-surface hover:bg-surface-hover flex flex-col max-w-sm justify-between rounded-2xl border-2 border-border-subtle p-3 m-0">
      <div className="flex gap-5">
        <div>
          <img src={extension.logo} alt={extension.name} />
        </div>
        <div>
          <h2>{extension.name}</h2>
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

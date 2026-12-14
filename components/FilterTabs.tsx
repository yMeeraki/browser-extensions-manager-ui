export default function FilterTabs() {
  const tabs: { label: string; value: string }[] = [
    { label: "All", value: "all" },
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
  ];
  return (
    <div className="flex gap-5">
      {tabs.map((tab) => {
        return <button 
        key={tab.value}
        className="cursor-pointer px-4 py-1.5 bg-surface hover:bg-accent hover:text-selected active:bg-accent rounded-full border font-medium border-subtle "
        >
            {tab.label}
        </button>;
      })}
    </div>
  );
}

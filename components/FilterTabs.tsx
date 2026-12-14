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
        className="px-4 py-1.5 rounded-full border font-medium border-amber-100 "
        >
            {tab.label}
        </button>;
      })}
    </div>
  );
}

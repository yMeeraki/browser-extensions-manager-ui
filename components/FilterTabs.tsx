"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const tabs: { label: string; value: string }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export default function FilterTabs() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const currentFilter = searchParams.get("status") || "all";

  function handleSelect(filter: string) {
    const params = new URLSearchParams(searchParams);
    if (filter !== "All") {
      params.set("status", filter);
    } else {
      params.delete("status");
    }
    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex gap-5">
      {tabs.map((tab) => {
        const isSelected = currentFilter === tab.value;
        return (
          <button
            key={tab.value}
            onClick={(e) => {
              handleSelect(tab.value);
            }}
            className={`cursor-pointer px-4 py-1.5 hover:bg-accent/50 active:bg-accent rounded-full border font-medium border-subtle ${isSelected ? "bg-accent text-selected" : "bg-surface"}`}
            defaultValue={searchParams.get("query")?.toString()}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

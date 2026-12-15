"use client";

import { useState } from "react";
import Toggle from "@/components/Toggle";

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
  const [isActive, setIsActive] = useState(extension.isActive);
  return (
    <section className="bg-surface hover:bg-surface-hover flex flex-col w-full max-w-lg justify-between rounded-2xl border-2 border-subtle p-3 m-0">
      <div className="flex gap-5">
        <div className="size-20 shrink-0">
          <img
            src={extension.logo}
            alt={`${extension.name} logo`}
            className="size-full object-contain"
          />
        </div>
        <div>
          <h2 className="text-lg font-bold mb-2">{extension.name}</h2>
          <p className="text-muted">{extension.description}</p>
        </div>
      </div>
      <div className="flex justify-between">
        <button className="px-4 py-1.5 rounded-full bg-surface/50  border-2 border-subtle hover:bg-surface hover:underline hover:underline-offset-2 hover:shadow-xl/30 cursor-pointer font-medium">
          Remove
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={isActive}
          aria-label={"Toggle switch"}
          onClick={() => setIsActive(!isActive)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 ${
            isActive ? "bg-accent" : "bg-neutral-300 dark:bg-neutral-600"
          }`}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              isActive ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>
    </section>
  );
}

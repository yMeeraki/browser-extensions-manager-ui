"use client"

import Image from "next/image";
import { useState } from "react";

export default function ThemeToggle() {
  const [toggle, setToggle] = useState(true)
  

  return (
    <>
      <button className="p-2 rounded-2xl bg-subtle">
        <Image
          src="/images/icon-sun.svg"
          alt="Sun Icon"
          width={30}
          height={30}
        />
      </button>
    </>
  );
}

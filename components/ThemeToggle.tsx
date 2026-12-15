"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      className="p-3 cursor-pointer rounded-lg bg-subtle shrink-0"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <img
        className="size-full object-contain"
        src={
          theme === "dark" ? "/images/icon-sun.svg" : "/images/icon-moon.svg"
        }
        alt={theme === "dark" ? "Sun Icon" : "Moon Icon"}
      />
    </button>
  );
}

// "use client"

//
// import { useState } from "react";

// export default function ThemeToggle() {
//   const [toggle, setToggle] = useState(true)

//   return (
//     <>
//       <button className="p-2 rounded-2xl bg-subtle">
//         <Image
//           src="/images/icon-sun.svg"
//           alt="Sun Icon"
//           width={30}
//           height={30}
//         />
//       </button>
//     </>
//   );
// }

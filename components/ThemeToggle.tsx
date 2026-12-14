import Image from "next/image";

export default function ThemeToggle() {
  return (
    <>
      <button className="p-2 rounded-2xl border border-amber-100">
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

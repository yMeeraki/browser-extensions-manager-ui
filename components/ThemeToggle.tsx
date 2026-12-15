import Image from "next/image";

export default function ThemeToggle() {
  return (
    <>
      <button className="p-2 rounded-2xl bg-subtle border border-sutle">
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

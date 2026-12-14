import Image from "next/image";

export default function ThemeToggle() {
  return (
    <div>
      <button>
        <Image
          src="/images/icon-sun.svg"
          alt="Sun Icon"
          width={30}
          height={30}
        />
      </button>
    </div>
  );
}

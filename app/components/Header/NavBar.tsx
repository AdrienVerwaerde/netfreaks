import Image from "next/image";
import Link from "next/link";
import SearchBar from "../SearchBar/SearchBar";

export default function NavBar() {
  return (
    <div className="w-full h-20 px-6 md:px-12 py-4 flex items-center justify-between">
      <Link href="/" className="cursor-pointer hover:scale-105 transition-all">
        <Image
          src="/logo.png"
          alt="Logo"
          width={160}
          height={160}
          className="h-auto"
        />
      </Link>
      <SearchBar />
    </div>
  );
}

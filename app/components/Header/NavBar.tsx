import Image from "next/image";
import Link from "next/link";
import SearchBar from "../SearchBar/SearchBar";
import { Heart } from "lucide-react";
import DarkModeButton from "../Buttons/DarkModeButton";

export default function NavBar() {
  return (
    <nav className="w-full h-20 px-6 md:px-12 py-4 flex items-center justify-between bg-background sticky top-0 z-50">
      <Link href="/" className="cursor-pointer hover:scale-105 transition-all">
        <Image
          src="/logo.png"
          alt="Logo"
          width={160}
          height={120}
          className="w-[120px] md:w-[160px]"
        />
      </Link>
      <div className="flex gap-4">
        <SearchBar />
        <Link
          href="/favorites"
          className="text-white hover:text-cyan-500 transition-colors flex items-center gap-2 border rounded-full border-cyan-800 bg-cyan-900/30 px-2.5 hover:border-cyan-500"
        >
          <Heart className="w-5 h-5" />
        </Link>
        <DarkModeButton />
      </div>
    </nav>
  );
}

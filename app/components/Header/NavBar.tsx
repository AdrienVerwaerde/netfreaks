import Link from "next/link";

export default function NavBar() {
  return (
    <div className="w-full h-20 px-6 md:px-12 py-4 flex items-center justify-between">
      <Link href="/" className="cursor-pointer hover:scale-102">
        <img src="/logo.png" alt="Logo" width={150} />
      </Link>
    </div>
  );
}

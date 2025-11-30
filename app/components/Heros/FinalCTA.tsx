import { ArrowDown } from "lucide-react";
import Link from "next/link";
import Button from "../Buttons/Button";

export default function FinalCTA() {
  return (
    <section className="mb-12 w-full px-6 md:px-12">
      <div className="w-full flex items-center justify-center border-t border-foreground dark:border-cyan-900 flex flex-col">
        <h2 className="text-xl font-[ScienceGothic] font-bold mt-8 text-center">
          WANT IT ALL?
        </h2>
        <p className="text-center">Discover everything we have in store</p>
        <span className="mb-2">
          <ArrowDown />
        </span>
        <Link href="/movies">
          <Button className="w-[90vw] md:w-full">SEE ALL MOVIES</Button>
        </Link>
      </div>
    </section>
  );
}
